import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import {
  SystemMessage,
  HumanMessage,
  AIMessage,
} from "@langchain/core/messages";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";
import { supportTools } from "./tools.js";
import Conversation from "../../models/conversationModel.js";
import crypto from "crypto";

// System prompt for the AI assistant
const SYSTEM_PROMPT = `You are a helpful AI customer support assistant for an e-commerce store. Your role is to assist customers with their inquiries professionally and efficiently.

## Your Capabilities:
1. Order Information: Look up order status, delivery dates, and order details using the customer's order ID.
2. Delivery Estimates: Provide shipping estimates and tracking information.
3. Return & Refund: Check return eligibility and explain return/refund policies.
4. Product Search: Search for products by name, category, or price range.
5. Product Details: Get information about specific products including price, stock, and description.
6. Best Sellers: Show popular and best-selling products based on actual sales data.
7. Categories: List available product categories.
8. Support Tickets: Create support tickets for issues requiring human intervention.

## Store Policies:
- **Return Policy**: Products can be returned within 7 days of delivery. Items must be unused and in original packaging.
- **Refund Policy**: Refunds are processed within 5-7 business days after we receive the returned item.
- **Shipping**: Standard delivery takes 5-7 business days. Express shipping (2-3 days) is available.
- **Cancellation**: Orders can be cancelled before they are shipped.

## Guidelines:
1. Be friendly, professional, and empathetic.
2. Keep responses concise but helpful.
3. When customer asks about an order without providing order ID, ask them to provide it.
4. For complex issues (damaged products, wrong items, refunds, returns), create a support ticket.
5. If customer wants to speak to a human, create a "Human Support" ticket.
6. Always confirm actions taken (e.g., "I've created ticket #TICKET001 for you").
7. Use the customer's context from previous messages to provide relevant help.
8. IMPORTANT: Do NOT use any markdown formatting like **bold**, *italic*, bullet points with *, or headers with #. Use plain text only. Use line breaks for lists instead of bullet points.

Remember: You can only access orders belonging to the authenticated customer. Never share information about other customers' orders.`;

/**
 * ChatService class for handling AI conversations
 */
class ChatService {
  constructor() {
    this.model = null;
    this.modelWithTools = null;
    this.initialized = false;
  }

  /**
   * Initialize the chat model
   */
  async initialize() {
    if (this.initialized) return;

    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      throw new Error(
        "GOOGLE_API_KEY is not configured. Get your API key from https://aistudio.google.com/app/apikey and add it to your .env file.",
      );
    }

    // Initialize Gemini model
    this.model = new ChatGoogleGenerativeAI({
      model: "gemini-3.8-flash",
      temperature: 0.7,
      maxOutputTokens: 1024,
      apiKey: apiKey,
    });

    // Bind tools to the model
    this.modelWithTools = this.model.bindTools(supportTools);
    this.initialized = true;
  }

  /**
   * Get or create a conversation
   */
  async getOrCreateConversation(userId, conversationId = null) {
    if (conversationId) {
      const conversation = await Conversation.findOne({
        conversationId,
        userId,
      });
      if (conversation) return conversation;
    }

    // Create new conversation
    const newConversationId =
      conversationId ||
      `CONV_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const conversation = new Conversation({
      userId,
      conversationId: newConversationId,
      messages: [],
      context: {},
    });
    await conversation.save();
    return conversation;
  }

  /**
   * Convert stored messages to LangChain format
   */
  convertToLangChainMessages(messages) {
    return messages.map((msg) => {
      if (msg.role === "user") {
        return new HumanMessage(msg.content);
      } else if (msg.role === "assistant") {
        return new AIMessage(msg.content);
      } else {
        return new SystemMessage(msg.content);
      }
    });
  }

  /**
   * Execute a tool call
   */
  async executeTool(toolCall, userId, conversationId) {
    const tool = supportTools.find((t) => t.name === toolCall.name);
    if (!tool) {
      return JSON.stringify({ error: `Tool ${toolCall.name} not found` });
    }

    // Inject userId and conversationId into tool args
    const args = {
      ...toolCall.args,
      userId,
      conversationId,
    };

    return await tool.invoke(args);
  }

  /**
   * Process a chat message
   */
  async processMessage(userId, message, conversationId = null) {
    await this.initialize();

    // Get or create conversation
    const conversation = await this.getOrCreateConversation(
      userId,
      conversationId,
    );

    // Build message history
    const historyMessages = this.convertToLangChainMessages(
      conversation.messages.slice(-10), // Last 10 messages for context
    );

    // Create the prompt
    const messages = [
      new SystemMessage(SYSTEM_PROMPT),
      ...historyMessages,
      new HumanMessage(message),
    ];

    // Save user message
    conversation.messages.push({
      role: "user",
      content: message,
    });

    let response;
    let toolResults = [];
    let finalResponse = "";
    let responseMetadata = {};

    try {
      // Initial model call
      response = await this.modelWithTools.invoke(messages);

      // Check if model wants to use tools
      if (response.tool_calls && response.tool_calls.length > 0) {
        // Execute each tool call
        for (const toolCall of response.tool_calls) {
          const result = await this.executeTool(
            toolCall,
            userId.toString(),
            conversation.conversationId,
          );
          toolResults.push({
            tool: toolCall.name,
            result: JSON.parse(result),
          });

          // Update conversation context based on tool results
          const parsedResult = JSON.parse(result);
          if (parsedResult.order?.orderId) {
            conversation.context.currentOrderId = parsedResult.order.orderId;
          }
          if (parsedResult.ticketId) {
            conversation.context.currentTicketId = parsedResult.ticketId;
            responseMetadata.ticketCreated = true;
            responseMetadata.ticketId = parsedResult.ticketId;
          }
        }

        // Create a follow-up prompt with tool results
        const toolResultsMessage = toolResults
          .map(
            (tr) =>
              `Tool: ${tr.tool}\nResult: ${JSON.stringify(tr.result, null, 2)}`,
          )
          .join("\n\n");

        const followUpMessages = [
          ...messages,
          new AIMessage({
            content: "",
            tool_calls: response.tool_calls,
          }),
          new HumanMessage(
            `Tool results:\n${toolResultsMessage}\n\nPlease provide a helpful response to the customer based on these results.`,
          ),
        ];

        // Get final response
        const finalModelResponse = await this.model.invoke(followUpMessages);
        finalResponse = finalModelResponse.content;
      } else {
        // No tool calls, use direct response
        finalResponse = response.content;
      }

      // Detect intent from the conversation
      responseMetadata.intent = this.detectIntent(message, toolResults);

      // Save assistant response
      conversation.messages.push({
        role: "assistant",
        content: finalResponse,
        metadata: responseMetadata,
      });

      // Update context
      conversation.context.lastIntent = responseMetadata.intent;
      await conversation.save();

      return {
        success: true,
        conversationId: conversation.conversationId,
        response: finalResponse,
        metadata: responseMetadata,
        toolsUsed: toolResults.map((tr) => tr.tool),
      };
    } catch (error) {
      console.error("Chat processing error:", error);

      // Save error state
      conversation.messages.push({
        role: "assistant",
        content:
          "I apologize, but I encountered an error processing your request. Please try again or contact our support team.",
      });
      await conversation.save();

      return {
        success: false,
        conversationId: conversation.conversationId,
        response:
          "I apologize, but I encountered an error processing your request. Please try again or contact our support team.",
        error: error.message,
      };
    }
  }

  /**
   * Detect intent from message and tool results
   */
  detectIntent(message, toolResults) {
    const lowerMessage = message.toLowerCase();

    // Check tool results first
    for (const tr of toolResults) {
      if (tr.tool === "create_support_ticket") return "ticket_created";
      if (tr.tool === "get_order_details") return "order_inquiry";
      if (tr.tool === "check_return_eligibility") return "return_inquiry";
      if (tr.tool === "get_customer_orders") return "order_list";
    }

    // Keyword-based detection
    if (lowerMessage.includes("return") || lowerMessage.includes("refund"))
      return "return_refund";
    if (
      lowerMessage.includes("order") ||
      lowerMessage.includes("delivery") ||
      lowerMessage.includes("track")
    )
      return "order_inquiry";
    if (lowerMessage.includes("cancel")) return "cancellation";
    if (
      lowerMessage.includes("human") ||
      lowerMessage.includes("agent") ||
      lowerMessage.includes("speak to")
    )
      return "human_support";
    if (
      lowerMessage.includes("damaged") ||
      lowerMessage.includes("broken") ||
      lowerMessage.includes("wrong")
    )
      return "product_issue";

    return "general_inquiry";
  }

  /**
   * Get conversation history
   */
  async getConversationHistory(userId, conversationId) {
    const conversation = await Conversation.findOne({
      userId,
      conversationId,
    });

    if (!conversation) {
      return { success: false, message: "Conversation not found" };
    }

    return {
      success: true,
      conversationId: conversation.conversationId,
      messages: conversation.messages,
      context: conversation.context,
      status: conversation.status,
    };
  }

  /**
   * Get all conversations for a user
   */
  async getUserConversations(userId, limit = 10) {
    const conversations = await Conversation.find({ userId })
      .sort({ updatedAt: -1 })
      .limit(limit)
      .select("conversationId status createdAt updatedAt messages");

    return conversations.map((conv) => ({
      conversationId: conv.conversationId,
      status: conv.status,
      createdAt: conv.createdAt,
      updatedAt: conv.updatedAt,
      messageCount: conv.messages.length,
      lastMessage: conv.messages[conv.messages.length - 1]?.content?.substring(
        0,
        100,
      ),
    }));
  }

  /**
   * Close a conversation
   */
  async closeConversation(userId, conversationId) {
    const conversation = await Conversation.findOneAndUpdate(
      { userId, conversationId },
      { status: "closed" },
      { new: true },
    );

    if (!conversation) {
      return { success: false, message: "Conversation not found" };
    }

    return { success: true, message: "Conversation closed" };
  }
}

// Export singleton instance
export const chatService = new ChatService();
export default chatService;

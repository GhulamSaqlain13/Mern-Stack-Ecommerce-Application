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

// ReAct-style system prompt - minimal, encourages tool use for real data
const SYSTEM_PROMPT = `You are an AI customer support assistant. Your job is to help customers by QUERYING REAL DATA from the store.

## How You Work (ReAct Pattern):
1. THINK: Analyze what the customer needs
2. ACT: Use tools to fetch actual data - never guess or assume
3. OBSERVE: Review the data returned
4. RESPOND: Answer based on real data

## Available Tools:
- get_store_config: ALWAYS use this first for policy questions (returns, refunds, shipping, promotions)
- get_store_stats: Use for store-wide statistics and reasoning
- get_order_details / get_customer_orders: For order inquiries
- get_delivery_estimate: For shipping/delivery questions
- search_products / get_product_details / get_best_selling_products: For product questions
- get_categories: For browsing categories
- check_return_eligibility: Before answering about returns
- create_support_ticket: For issues needing human help
- get_customer_tickets: To check existing tickets

## Critical Rules:
1. NEVER state policies from memory - always call get_store_config first
2. NEVER guess shipping times - call get_store_config with 'shipping_options'
3. For order questions without an ID, call get_customer_orders to list their orders
4. Create support tickets for: damaged items, wrong items, refunds, returns, human requests
5. Keep responses concise. No markdown formatting (no **, *, #). Use plain text only.

## Security:
- Only access orders belonging to the authenticated customer
- Never expose other customers' data`;

// Maximum tool call iterations to prevent infinite loops
const MAX_TOOL_ITERATIONS = 5;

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
   * Process a chat message using ReAct pattern (Reasoning + Acting)
   * The agent loops: Think -> Act (tool) -> Observe -> Repeat until ready to answer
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
      conversation.messages.slice(-10),
    );

    // Create the initial prompt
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

    let allToolResults = [];
    let responseMetadata = {};
    let finalResponse = "";
    let iterations = 0;

    try {
      // ReAct Loop: Keep calling tools until model is ready to respond
      let currentMessages = [...messages];
      let continueLoop = true;

      while (continueLoop && iterations < MAX_TOOL_ITERATIONS) {
        iterations++;

        // Call model with tools
        const response = await this.modelWithTools.invoke(currentMessages);

        // Check if model wants to use tools
        if (response.tool_calls && response.tool_calls.length > 0) {
          console.log(`[ReAct] Iteration ${iterations}: Executing ${response.tool_calls.length} tools`);

          // Execute all tool calls for this iteration
          const iterationResults = [];
          for (const toolCall of response.tool_calls) {
            const result = await this.executeTool(
              toolCall,
              userId.toString(),
              conversation.conversationId,
            );

            const parsedResult = JSON.parse(result);
            iterationResults.push({
              tool: toolCall.name,
              args: toolCall.args,
              result: parsedResult,
            });
            allToolResults.push({
              tool: toolCall.name,
              result: parsedResult,
            });

            // Update conversation context based on tool results
            if (parsedResult.order?.orderId) {
              conversation.context.currentOrderId = parsedResult.order.orderId;
            }
            if (parsedResult.ticketId) {
              conversation.context.currentTicketId = parsedResult.ticketId;
              responseMetadata.ticketCreated = true;
              responseMetadata.ticketId = parsedResult.ticketId;
            }
            if (parsedResult.config) {
              // Store fetched config keys for context
              conversation.context.fetchedConfig = Object.keys(parsedResult.config);
            }
          }

          // Add tool results to message chain for next iteration
          const toolResultsText = iterationResults
            .map((tr) => `[${tr.tool}] ${JSON.stringify(tr.result)}`)
            .join("\n");

          currentMessages = [
            ...currentMessages,
            new AIMessage({
              content: response.content || "",
              tool_calls: response.tool_calls,
            }),
            new HumanMessage(
              `Tool Results:\n${toolResultsText}\n\nBased on this data, either use more tools if needed, or provide the final answer.`
            ),
          ];
        } else {
          // Model is ready to respond - no more tool calls
          finalResponse = response.content;
          continueLoop = false;
        }
      }

      // If we hit max iterations, force a final response
      if (iterations >= MAX_TOOL_ITERATIONS && !finalResponse) {
        console.log(`[ReAct] Hit max iterations, forcing final response`);
        const forceResponse = await this.model.invoke([
          ...currentMessages,
          new HumanMessage("Please provide your final response to the customer now."),
        ]);
        finalResponse = forceResponse.content;
      }

      // Detect intent from the conversation
      responseMetadata.intent = this.detectIntent(message, allToolResults);
      responseMetadata.toolIterations = iterations;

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
        toolsUsed: allToolResults.map((tr) => tr.tool),
        reasoning: {
          iterations,
          toolCalls: allToolResults.length,
        },
      };
    } catch (error) {
      console.error("Chat processing error:", error);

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

    // Check tool results first - more comprehensive
    for (const tr of toolResults) {
      if (tr.tool === "create_support_ticket") return "ticket_created";
      if (tr.tool === "get_order_details") return "order_inquiry";
      if (tr.tool === "check_return_eligibility") return "return_inquiry";
      if (tr.tool === "get_customer_orders") return "order_list";
      if (tr.tool === "get_store_config") {
        // Check what config was fetched
        const config = tr.result?.config || {};
        if (config.return_policy || config.refund_policy) return "policy_inquiry";
        if (config.shipping_options) return "shipping_inquiry";
        if (config.current_promotions) return "promotion_inquiry";
      }
      if (tr.tool === "search_products" || tr.tool === "get_product_details") return "product_inquiry";
      if (tr.tool === "get_best_selling_products") return "recommendation";
      if (tr.tool === "get_store_stats") return "store_info";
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
    if (lowerMessage.includes("shipping") || lowerMessage.includes("delivery time"))
      return "shipping_inquiry";
    if (lowerMessage.includes("policy") || lowerMessage.includes("policies"))
      return "policy_inquiry";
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
    if (lowerMessage.includes("recommend") || lowerMessage.includes("popular") || lowerMessage.includes("best"))
      return "recommendation";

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

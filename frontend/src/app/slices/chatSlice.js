import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api";

// Async thunks

// Send message to AI
export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ message, conversationId }, { rejectWithValue }) => {
    try {
      const response = await API.post("/chat", { message, conversationId });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to send message"
      );
    }
  }
);

// Start new conversation
export const startNewConversation = createAsyncThunk(
  "chat/startNew",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.post("/chat/new");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to start conversation"
      );
    }
  }
);

// Get conversation history
export const getConversationHistory = createAsyncThunk(
  "chat/getHistory",
  async (conversationId, { rejectWithValue }) => {
    try {
      const response = await API.get(`/chat/history/${conversationId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get history"
      );
    }
  }
);

// Get all conversations
export const getConversations = createAsyncThunk(
  "chat/getConversations",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.get("/chat/conversations");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get conversations"
      );
    }
  }
);

// Get customer tickets
export const getTickets = createAsyncThunk(
  "chat/getTickets",
  async (status, { rejectWithValue }) => {
    try {
      const url = status ? `/chat/tickets?status=${status}` : "/chat/tickets";
      const response = await API.get(url);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get tickets"
      );
    }
  }
);

// Get ticket details
export const getTicketDetails = createAsyncThunk(
  "chat/getTicketDetails",
  async (ticketId, { rejectWithValue }) => {
    try {
      const response = await API.get(`/chat/tickets/${ticketId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get ticket"
      );
    }
  }
);

// Close conversation
export const closeConversation = createAsyncThunk(
  "chat/closeConversation",
  async (conversationId, { rejectWithValue }) => {
    try {
      const response = await API.patch(`/chat/close/${conversationId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to close conversation"
      );
    }
  }
);

// Initial state
const initialState = {
  // Chat state
  isOpen: false,
  currentConversationId: null,
  messages: [],
  conversations: [],
  isTyping: false,

  // Tickets state
  tickets: [],
  currentTicket: null,

  // Loading states
  loading: false,
  sendingMessage: false,
  loadingHistory: false,
  loadingTickets: false,

  // Errors
  error: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    // Toggle chat window
    toggleChat: (state) => {
      state.isOpen = !state.isOpen;
    },
    openChat: (state) => {
      state.isOpen = true;
    },
    closeChat: (state) => {
      state.isOpen = false;
    },

    // Add optimistic user message
    addUserMessage: (state, action) => {
      state.messages.push({
        role: "user",
        content: action.payload,
        timestamp: new Date().toISOString(),
      });
    },

    // Set typing indicator
    setTyping: (state, action) => {
      state.isTyping = action.payload;
    },

    // Clear messages (new conversation)
    clearMessages: (state) => {
      state.messages = [];
      state.currentConversationId = null;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Set current conversation
    setCurrentConversation: (state, action) => {
      state.currentConversationId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Send message
      .addCase(sendMessage.pending, (state) => {
        state.sendingMessage = true;
        state.isTyping = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sendingMessage = false;
        state.isTyping = false;
        state.currentConversationId = action.payload.conversationId;
        state.messages.push({
          role: "assistant",
          content: action.payload.message,
          metadata: action.payload.metadata,
          timestamp: new Date().toISOString(),
        });
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.sendingMessage = false;
        state.isTyping = false;
        state.error = action.payload;
        // Add error message
        state.messages.push({
          role: "assistant",
          content:
            "Sorry, I encountered an error. Please try again.",
          isError: true,
          timestamp: new Date().toISOString(),
        });
      })

      // Start new conversation
      .addCase(startNewConversation.pending, (state) => {
        state.loading = true;
      })
      .addCase(startNewConversation.fulfilled, (state, action) => {
        state.loading = false;
        state.currentConversationId = action.payload.conversationId;
        state.messages = [];
      })
      .addCase(startNewConversation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get conversation history
      .addCase(getConversationHistory.pending, (state) => {
        state.loadingHistory = true;
      })
      .addCase(getConversationHistory.fulfilled, (state, action) => {
        state.loadingHistory = false;
        state.messages = action.payload.messages || [];
        state.currentConversationId = action.payload.conversationId;
      })
      .addCase(getConversationHistory.rejected, (state, action) => {
        state.loadingHistory = false;
        state.error = action.payload;
      })

      // Get conversations
      .addCase(getConversations.pending, (state) => {
        state.loading = true;
      })
      .addCase(getConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload.conversations || [];
      })
      .addCase(getConversations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get tickets
      .addCase(getTickets.pending, (state) => {
        state.loadingTickets = true;
      })
      .addCase(getTickets.fulfilled, (state, action) => {
        state.loadingTickets = false;
        state.tickets = action.payload.tickets || [];
      })
      .addCase(getTickets.rejected, (state, action) => {
        state.loadingTickets = false;
        state.error = action.payload;
      })

      // Get ticket details
      .addCase(getTicketDetails.fulfilled, (state, action) => {
        state.currentTicket = action.payload.ticket;
      })

      // Close conversation
      .addCase(closeConversation.fulfilled, (state) => {
        state.messages = [];
        state.currentConversationId = null;
      });
  },
});

export const {
  toggleChat,
  openChat,
  closeChat,
  addUserMessage,
  setTyping,
  clearMessages,
  clearError,
  setCurrentConversation,
} = chatSlice.actions;

export default chatSlice.reducer;

import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Avatar,
  CircularProgress,
  Divider,
  useTheme,
  alpha,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import CloseIcon from "@mui/icons-material/Close";
import RefreshIcon from "@mui/icons-material/Refresh";
import {
  sendMessage,
  addUserMessage,
  startNewConversation,
} from "../../app/slices/chatSlice";
import MessageBubble from "./MessageBubble";
import TicketCard from "./TicketCard";

/**
 * ChatWindow - Main chat interface
 */
const ChatWindow = ({ onClose }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const {
    messages,
    currentConversationId,
    isTyping,
    sendingMessage,
    loading,
  } = useSelector((state) => state.chat);

  const [inputValue, setInputValue] = useState("");

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input on open
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    const message = inputValue.trim();
    if (!message || sendingMessage) return;

    // Clear input
    setInputValue("");

    // Add user message optimistically
    dispatch(addUserMessage(message));

    // Send to AI
    dispatch(
      sendMessage({
        message,
        conversationId: currentConversationId,
      })
    );
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleNewChat = () => {
    dispatch(startNewConversation());
  };

  // Welcome message if no messages
  const showWelcome = messages.length === 0;

  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        borderRadius: "inherit",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: "white",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "rgba(255,255,255,0.2)",
            width: 40,
            height: 40,
          }}
        >
          <SmartToyIcon />
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" fontWeight={600}>
            AI Support Assistant
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.9 }}>
            {isTyping ? "Typing..." : "Online"}
          </Typography>
        </Box>
        <IconButton
          size="small"
          onClick={handleNewChat}
          sx={{ color: "white" }}
          title="New conversation"
        >
          <RefreshIcon />
        </IconButton>
        <IconButton
          size="small"
          onClick={onClose}
          sx={{ color: "white" }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Messages Area */}
      <Box
        sx={{
          flex: 1,
          overflow: "auto",
          p: 2,
          bgcolor: alpha(theme.palette.grey[100], 0.5),
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
        }}
      >
        {/* Welcome Message */}
        {showWelcome && !loading && (
          <Box
            sx={{
              textAlign: "center",
              py: 4,
              px: 2,
            }}
          >
            <Avatar
              sx={{
                width: 64,
                height: 64,
                mx: "auto",
                mb: 2,
                bgcolor: theme.palette.primary.main,
              }}
            >
              <SmartToyIcon sx={{ fontSize: 36 }} />
            </Avatar>
            <Typography variant="h6" gutterBottom>
              Hi! How can I help you today?
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              I can help you with order tracking, returns, refunds, and more.
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1,
                justifyContent: "center",
              }}
            >
              {[
                "Track my order",
                "Return policy",
                "Refund status",
                "Speak to human",
              ].map((suggestion) => (
                <Box
                  key={suggestion}
                  onClick={() => {
                    setInputValue(suggestion);
                    inputRef.current?.focus();
                  }}
                  sx={{
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    bgcolor: "white",
                    border: `1px solid ${theme.palette.divider}`,
                    cursor: "pointer",
                    fontSize: "0.875rem",
                    "&:hover": {
                      bgcolor: theme.palette.primary.light,
                      color: "white",
                      borderColor: theme.palette.primary.light,
                    },
                    transition: "all 0.2s",
                  }}
                >
                  {suggestion}
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {/* Loading */}
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress size={32} />
          </Box>
        )}

        {/* Messages */}
        {messages.map((msg, index) => (
          <Box key={index}>
            <MessageBubble message={msg} />
            {/* Show ticket card if ticket was created */}
            {msg.metadata?.ticketCreated && (
              <TicketCard ticketId={msg.metadata.ticketId} />
            )}
          </Box>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              alignSelf: "flex-start",
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: theme.palette.primary.main,
              }}
            >
              <SmartToyIcon sx={{ fontSize: 18 }} />
            </Avatar>
            <Box
              sx={{
                bgcolor: "white",
                px: 2,
                py: 1,
                borderRadius: 2,
                display: "flex",
                gap: 0.5,
              }}
            >
              {[0, 1, 2].map((i) => (
                <Box
                  key={i}
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: theme.palette.grey[400],
                    animation: "typing 1.4s infinite",
                    animationDelay: `${i * 0.2}s`,
                    "@keyframes typing": {
                      "0%, 60%, 100%": { transform: "translateY(0)" },
                      "30%": { transform: "translateY(-6px)" },
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        )}

        <div ref={messagesEndRef} />
      </Box>

      <Divider />

      {/* Input Area */}
      <Box
        sx={{
          p: 2,
          bgcolor: "background.paper",
          display: "flex",
          gap: 1,
          alignItems: "flex-end",
        }}
      >
        <TextField
          ref={inputRef}
          fullWidth
          multiline
          maxRows={4}
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={sendingMessage}
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              bgcolor: alpha(theme.palette.grey[100], 0.5),
            },
          }}
        />
        <IconButton
          color="primary"
          onClick={handleSend}
          disabled={!inputValue.trim() || sendingMessage}
          sx={{
            bgcolor: theme.palette.primary.main,
            color: "white",
            "&:hover": {
              bgcolor: theme.palette.primary.dark,
            },
            "&:disabled": {
              bgcolor: theme.palette.grey[300],
              color: theme.palette.grey[500],
            },
          }}
        >
          {sendingMessage ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            <SendIcon />
          )}
        </IconButton>
      </Box>
    </Paper>
  );
};

export default ChatWindow;

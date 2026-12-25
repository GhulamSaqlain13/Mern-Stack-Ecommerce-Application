import {
  Box,
  Typography,
  Avatar,
  Paper,
  useTheme,
  alpha,
} from "@mui/material";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import ErrorIcon from "@mui/icons-material/Error";

/**
 * MessageBubble - Individual chat message
 */
const MessageBubble = ({ message }) => {
  const theme = useTheme();
  const isUser = message.role === "user";
  const isError = message.isError;

  // Format timestamp
  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isUser ? "row-reverse" : "row",
        alignItems: "flex-start",
        gap: 1,
        maxWidth: "90%",
        alignSelf: isUser ? "flex-end" : "flex-start",
      }}
    >
      {/* Avatar */}
      <Avatar
        sx={{
          width: 32,
          height: 32,
          bgcolor: isUser
            ? theme.palette.secondary.main
            : isError
            ? theme.palette.error.main
            : theme.palette.primary.main,
        }}
      >
        {isUser ? (
          <PersonIcon sx={{ fontSize: 18 }} />
        ) : isError ? (
          <ErrorIcon sx={{ fontSize: 18 }} />
        ) : (
          <SmartToyIcon sx={{ fontSize: 18 }} />
        )}
      </Avatar>

      {/* Message Content */}
      <Box sx={{ maxWidth: "calc(100% - 44px)" }}>
        <Paper
          elevation={0}
          sx={{
            px: 2,
            py: 1.5,
            borderRadius: 2,
            bgcolor: isUser
              ? theme.palette.primary.main
              : isError
              ? alpha(theme.palette.error.main, 0.1)
              : "white",
            color: isUser ? "white" : "text.primary",
            border: isUser
              ? "none"
              : isError
              ? `1px solid ${theme.palette.error.main}`
              : `1px solid ${theme.palette.divider}`,
            borderTopLeftRadius: isUser ? 16 : 4,
            borderTopRightRadius: isUser ? 4 : 16,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              lineHeight: 1.6,
            }}
          >
            {message.content}
          </Typography>
        </Paper>

        {/* Timestamp */}
        <Typography
          variant="caption"
          sx={{
            display: "block",
            color: "text.secondary",
            mt: 0.5,
            textAlign: isUser ? "right" : "left",
            px: 1,
          }}
        >
          {formatTime(message.timestamp || message.createdAt)}
        </Typography>
      </Box>
    </Box>
  );
};

export default MessageBubble;

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Fab,
  Badge,
  Zoom,
  Tooltip,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";
import { toggleChat } from "../../app/slices/chatSlice";
import ChatWindow from "./ChatWindow";

/**
 * ChatWidget - Floating chat button and window
 * Renders a floating action button that opens the AI support chat
 */
const ChatWidget = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { isOpen } = useSelector((state) => state.chat);
  const { isAuthenticated } = useSelector((state) => state.user);
  const [showTooltip, setShowTooltip] = useState(false);

  // Show tooltip after 3 seconds
  useEffect(() => {
    if (!isOpen && isAuthenticated) {
      const timer = setTimeout(() => setShowTooltip(true), 3000);
      return () => clearTimeout(timer);
    } else {
      setShowTooltip(false);
    }
  }, [isOpen, isAuthenticated]);

  // Don't render if user is not logged in
  if (!isAuthenticated) return null;

  const handleToggle = () => {
    dispatch(toggleChat());
    setShowTooltip(false);
  };

  return (
    <>
      {/* Chat Window */}
      <Zoom in={isOpen}>
        <Box
          sx={{
            position: "fixed",
            bottom: isMobile ? 0 : 90,
            right: isMobile ? 0 : 20,
            width: isMobile ? "100%" : 400,
            height: isMobile ? "100%" : 550,
            maxHeight: isMobile ? "100vh" : "calc(100vh - 120px)",
            zIndex: 1300,
            display: isOpen ? "flex" : "none",
            flexDirection: "column",
            borderRadius: isMobile ? 0 : 2,
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          }}
        >
          <ChatWindow onClose={handleToggle} />
        </Box>
      </Zoom>

      {/* Floating Action Button */}
      <Tooltip
        title="Need help? Chat with our AI assistant!"
        open={showTooltip && !isOpen}
        arrow
        placement="left"
      >
        <Fab
          color="primary"
          aria-label="chat"
          onClick={handleToggle}
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            zIndex: 1200,
            width: 60,
            height: 60,
            transition: "all 0.3s ease",
            "&:hover": {
              transform: "scale(1.1)",
            },
            background: isOpen
              ? theme.palette.error.main
              : `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          }}
        >
          <Badge
            badgeContent={0}
            color="error"
            invisible={true}
          >
            {isOpen ? <CloseIcon /> : <ChatIcon />}
          </Badge>
        </Fab>
      </Tooltip>
    </>
  );
};

export default ChatWidget;

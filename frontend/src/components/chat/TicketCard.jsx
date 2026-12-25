import { Box, Paper, Typography, Chip, useTheme, alpha } from "@mui/material";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

/**
 * TicketCard - Displays ticket confirmation in chat
 */
const TicketCard = ({ ticketId }) => {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        ml: 5,
        mr: 2,
        mt: 1,
        borderRadius: 2,
        bgcolor: alpha(theme.palette.success.main, 0.08),
        border: `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        <CheckCircleIcon color="success" sx={{ fontSize: 20 }} />
        <Typography variant="subtitle2" color="success.dark" fontWeight={600}>
          Support Ticket Created
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          p: 1.5,
          bgcolor: "white",
          borderRadius: 1,
        }}
      >
        <ConfirmationNumberIcon color="primary" />
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Ticket Number
          </Typography>
          <Typography variant="subtitle1" fontWeight={600}>
            {ticketId}
          </Typography>
        </Box>
        <Chip
          label="Open"
          size="small"
          color="warning"
          sx={{ fontWeight: 500 }}
        />
      </Box>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: "block", mt: 1.5 }}
      >
        Our support team will review your request and get back to you within
        24-48 hours.
      </Typography>
    </Paper>
  );
};

export default TicketCard;

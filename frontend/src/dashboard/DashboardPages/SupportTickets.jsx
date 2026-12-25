import { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Pagination,
  Card,
  Grid,
  alpha,
  useTheme,
  Tooltip,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import API from "../../app/api";

/**
 * SupportTickets - Admin dashboard for managing support tickets
 */
const SupportTickets = () => {
  const theme = useTheme();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    page: 1,
  });
  const [totalPages, setTotalPages] = useState(1);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [updateData, setUpdateData] = useState({
    status: "",
    priority: "",
    adminNote: "",
    resolution: "",
  });
  const [updating, setUpdating] = useState(false);

  // Fetch tickets
  const fetchTickets = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append("status", filters.status);
      if (filters.priority) params.append("priority", filters.priority);
      params.append("page", filters.page);
      params.append("limit", 10);

      const response = await API.get(`/chat/admin/tickets?${params}`);
      setTickets(response.data.tickets);
      setStats(response.data.stats || {});
      setTotalPages(response.data.pages || 1);
    } catch (error) {
      console.error("Failed to fetch tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [filters]);

  // Handle ticket update
  const handleUpdateTicket = async () => {
    if (!selectedTicket) return;
    setUpdating(true);
    try {
      const updatePayload = {};
      if (updateData.status) updatePayload.status = updateData.status;
      if (updateData.priority) updatePayload.priority = updateData.priority;
      if (updateData.adminNote) updatePayload.adminNote = updateData.adminNote;
      if (updateData.resolution) updatePayload.resolution = updateData.resolution;

      await API.patch(
        `/chat/admin/tickets/${selectedTicket.ticketId}`,
        updatePayload
      );
      setDialogOpen(false);
      setSelectedTicket(null);
      setUpdateData({ status: "", priority: "", adminNote: "", resolution: "" });
      fetchTickets();
    } catch (error) {
      console.error("Failed to update ticket:", error);
    } finally {
      setUpdating(false);
    }
  };

  // Open ticket dialog
  const openTicketDialog = (ticket) => {
    setSelectedTicket(ticket);
    setUpdateData({
      status: ticket.status,
      priority: ticket.priority,
      adminNote: "",
      resolution: ticket.resolution || "",
    });
    setDialogOpen(true);
  };

  // Priority colors
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Urgent":
        return "error";
      case "High":
        return "warning";
      case "Medium":
        return "info";
      case "Low":
        return "success";
      default:
        return "default";
    }
  };

  // Status colors
  const getStatusColor = (status) => {
    switch (status) {
      case "Open":
        return "error";
      case "In Progress":
        return "warning";
      case "Pending Customer":
        return "info";
      case "Resolved":
        return "success";
      case "Closed":
        return "default";
      default:
        return "default";
    }
  };

  return (
    <Box>
      {/* Header */}
      <Typography variant="h5" fontWeight={600} mb={3}>
        Support Tickets
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={2} mb={3}>
        {[
          { label: "Open", value: stats.Open || 0, color: theme.palette.error.main },
          {
            label: "In Progress",
            value: stats["In Progress"] || 0,
            color: theme.palette.warning.main,
          },
          {
            label: "Resolved",
            value: stats.Resolved || 0,
            color: theme.palette.success.main,
          },
          { label: "Closed", value: stats.Closed || 0, color: theme.palette.grey[500] },
        ].map((stat) => (
          <Grid item xs={6} md={3} key={stat.label}>
            <Card
              sx={{
                p: 2,
                borderLeft: `4px solid ${stat.color}`,
                bgcolor: alpha(stat.color, 0.05),
              }}
            >
              <Typography variant="h4" fontWeight={600}>
                {stat.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {stat.label}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select
                value={filters.status}
                label="Status"
                onChange={(e) =>
                  setFilters({ ...filters, status: e.target.value, page: 1 })
                }
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Open">Open</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Pending Customer">Pending Customer</MenuItem>
                <MenuItem value="Resolved">Resolved</MenuItem>
                <MenuItem value="Closed">Closed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Priority</InputLabel>
              <Select
                value={filters.priority}
                label="Priority"
                onChange={(e) =>
                  setFilters({ ...filters, priority: e.target.value, page: 1 })
                }
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Urgent">Urgent</MenuItem>
                <MenuItem value="High">High</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Low">Low</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Tickets Table */}
      <TableContainer component={Paper}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress />
          </Box>
        ) : tickets.length === 0 ? (
          <Box sx={{ p: 4, textAlign: "center" }}>
            <ConfirmationNumberIcon
              sx={{ fontSize: 48, color: "text.secondary", mb: 2 }}
            />
            <Typography color="text.secondary">No tickets found</Typography>
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Ticket ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.ticketId} hover>
                  <TableCell>
                    <Typography fontWeight={500}>{ticket.ticketId}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {ticket.userId?.name || "Unknown"}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {ticket.userId?.email}
                    </Typography>
                  </TableCell>
                  <TableCell>{ticket.category}</TableCell>
                  <TableCell sx={{ maxWidth: 200 }}>
                    <Typography noWrap title={ticket.subject}>
                      {ticket.subject}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={ticket.priority}
                      size="small"
                      color={getPriorityColor(ticket.priority)}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={ticket.status}
                      size="small"
                      color={getStatusColor(ticket.status)}
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Tooltip title="View & Edit">
                      <IconButton
                        size="small"
                        onClick={() => openTicketDialog(ticket)}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
          <Pagination
            count={totalPages}
            page={filters.page}
            onChange={(_, page) => setFilters({ ...filters, page })}
            color="primary"
          />
        </Box>
      )}

      {/* Ticket Detail Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          Ticket: {selectedTicket?.ticketId}
        </DialogTitle>
        <DialogContent dividers>
          {selectedTicket && (
            <Grid container spacing={3}>
              {/* Ticket Info */}
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Customer
                </Typography>
                <Typography gutterBottom>
                  {selectedTicket.userId?.name} ({selectedTicket.userId?.email})
                </Typography>

                <Typography variant="subtitle2" color="text.secondary" mt={2}>
                  Category
                </Typography>
                <Typography gutterBottom>{selectedTicket.category}</Typography>

                <Typography variant="subtitle2" color="text.secondary" mt={2}>
                  Subject
                </Typography>
                <Typography gutterBottom>{selectedTicket.subject}</Typography>

                <Typography variant="subtitle2" color="text.secondary" mt={2}>
                  Description
                </Typography>
                <Typography>{selectedTicket.description}</Typography>
              </Grid>

              {/* Update Form */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={updateData.status}
                    label="Status"
                    onChange={(e) =>
                      setUpdateData({ ...updateData, status: e.target.value })
                    }
                  >
                    <MenuItem value="Open">Open</MenuItem>
                    <MenuItem value="In Progress">In Progress</MenuItem>
                    <MenuItem value="Pending Customer">Pending Customer</MenuItem>
                    <MenuItem value="Resolved">Resolved</MenuItem>
                    <MenuItem value="Closed">Closed</MenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Priority</InputLabel>
                  <Select
                    value={updateData.priority}
                    label="Priority"
                    onChange={(e) =>
                      setUpdateData({ ...updateData, priority: e.target.value })
                    }
                  >
                    <MenuItem value="Low">Low</MenuItem>
                    <MenuItem value="Medium">Medium</MenuItem>
                    <MenuItem value="High">High</MenuItem>
                    <MenuItem value="Urgent">Urgent</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Add Note"
                  placeholder="Internal note..."
                  value={updateData.adminNote}
                  onChange={(e) =>
                    setUpdateData({ ...updateData, adminNote: e.target.value })
                  }
                  sx={{ mb: 2 }}
                />

                {(updateData.status === "Resolved" ||
                  updateData.status === "Closed") && (
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Resolution"
                    placeholder="How was this resolved?"
                    value={updateData.resolution}
                    onChange={(e) =>
                      setUpdateData({ ...updateData, resolution: e.target.value })
                    }
                  />
                )}
              </Grid>

              {/* Admin Notes History */}
              {selectedTicket.adminNotes?.length > 0 && (
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary" mb={1}>
                    Previous Notes
                  </Typography>
                  {selectedTicket.adminNotes.map((note, idx) => (
                    <Paper key={idx} sx={{ p: 1.5, mb: 1, bgcolor: "grey.50" }}>
                      <Typography variant="body2">{note.note}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {note.addedBy?.name} -{" "}
                        {new Date(note.addedAt).toLocaleString()}
                      </Typography>
                    </Paper>
                  ))}
                </Grid>
              )}
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleUpdateTicket}
            disabled={updating}
          >
            {updating ? <CircularProgress size={24} /> : "Update Ticket"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SupportTickets;

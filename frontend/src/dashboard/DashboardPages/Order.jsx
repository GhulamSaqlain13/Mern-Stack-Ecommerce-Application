import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Typography,
} from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../app/slices/orderSlice";
import TableSkeleton from "../../components/skeletons/TableSkeleton";

const cardStyles = {
  bgcolor: "#FFFFFF",
  border: "1px solid #EEECEA",
  borderRadius: "24px",
  overflow: "hidden",
  boxSizing: "border-box",
};

const Order = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return { bg: "#E3F7EA", color: "#15803D" };
      case "shipped":
        return { bg: "#E0F2FE", color: "#0369A1" };
      case "processing":
        return { bg: "#FFF4E0", color: "#E07B1A" };
      default:
        return { bg: "#F5F5F4", color: "#57534E" };
    }
  };

  const getPaymentColor = (status) => {
    return status === "paid"
      ? { bg: "#E3F7EA", color: "#15803D" }
      : { bg: "#FDECEC", color: "#C8312F" };
  };

  if (loading) {
    return <TableSkeleton columns={8} rows={6} />;
  }

  return (
    <>
      {/* Page Header */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "16px",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <Typography
            component="h1"
            sx={{
              margin: 0,
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: { xs: "28px", md: "34px" },
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#0F0F10",
            }}
          >
            Orders
          </Typography>
          <Typography
            sx={{
              margin: 0,
              fontSize: "15px",
              color: "#57534E",
            }}
          >
            View and manage customer orders.
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            bgcolor: "#F5F5F4",
            borderRadius: "999px",
            px: "16px",
            py: "8px",
          }}
        >
          <Typography sx={{ fontSize: "14px", fontWeight: 500, color: "#57534E" }}>
            Total Orders:
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#0F0F10",
            }}
          >
            {orders.length}
          </Typography>
        </Box>
      </Box>

      {/* Orders Table */}
      <Box sx={cardStyles}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: "#0F0F10",
                }}
              >
                {[
                  "Order ID",
                  "Customer",
                  "Phone",
                  "City",
                  "Total",
                  "Status",
                  "Payment",
                  "Date",
                ].map((header) => (
                  <TableCell
                    key={header}
                    sx={{
                      color: "#FFFFFF",
                      fontWeight: 600,
                      fontSize: "13px",
                      letterSpacing: "0.02em",
                      py: 2,
                      borderBottom: "none",
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    sx={{
                      textAlign: "center",
                      py: 8,
                      color: "#57534E",
                    }}
                  >
                    <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>
                      No orders yet
                    </Typography>
                    <Typography sx={{ fontSize: "14px", mt: 1 }}>
                      Orders will appear here once customers start buying.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((order, index) => {
                  const statusColors = getStatusColor(order.status);
                  const paymentColors = getPaymentColor(order.paymentStatus);

                  return (
                    <TableRow
                      key={order._id}
                      sx={{
                        bgcolor: index % 2 === 0 ? "#FFFFFF" : "#FAFAF9",
                        "&:hover": { bgcolor: "#F5F5F4" },
                        transition: "background 0.15s",
                      }}
                    >
                      <TableCell
                        sx={{
                          fontSize: "13px",
                          fontFamily: "monospace",
                          color: "#57534E",
                          maxWidth: "120px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {order._id.slice(-8)}
                      </TableCell>

                      <TableCell
                        sx={{
                          fontSize: "14px",
                          fontWeight: 500,
                          color: "#0F0F10",
                        }}
                      >
                        {order.shippingAddress?.fullName || "N/A"}
                      </TableCell>

                      <TableCell sx={{ fontSize: "14px", color: "#57534E" }}>
                        {order.shippingAddress?.phone || "N/A"}
                      </TableCell>

                      <TableCell sx={{ fontSize: "14px", color: "#57534E" }}>
                        {order.shippingAddress?.city || "N/A"}
                      </TableCell>

                      <TableCell
                        sx={{
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "#0F0F10",
                        }}
                      >
                        Rs {order.totalPrice}
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={order.status}
                          size="small"
                          sx={{
                            bgcolor: statusColors.bg,
                            color: statusColors.color,
                            fontWeight: 600,
                            fontSize: "12px",
                            borderRadius: "999px",
                            textTransform: "capitalize",
                          }}
                        />
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={order.paymentStatus}
                          size="small"
                          sx={{
                            bgcolor: paymentColors.bg,
                            color: paymentColors.color,
                            fontWeight: 600,
                            fontSize: "12px",
                            borderRadius: "999px",
                            textTransform: "capitalize",
                          }}
                        />
                      </TableCell>

                      <TableCell sx={{ fontSize: "14px", color: "#57534E" }}>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
};

export default Order;

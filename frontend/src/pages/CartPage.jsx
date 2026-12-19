import React, { useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
  Select,
  MenuItem,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import Loader from "../components/Loader";
import { useToast } from "../context/ToastContext";
import {
  removeFromCart,
  updateCart,
  clearCart,
  fetchCart,
} from "../app/slices/cartSlice";
import { createCheckoutSession } from "../app/slices/orderSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const toast = useToast();

  const { cartItems, totalPrice, loading, error } = useSelector(
    (state) => state.cart,
  );

  const { checkoutUrl, loading: checkoutLoading } = useSelector(
    (state) => state.order,
  );
  // console.log("CART ITEMS", cartItems);
  const handleCheckout = () => {
    dispatch(createCheckoutSession());
  };

  // Redirect to Stripe
  useEffect(() => {
    if (checkoutUrl) {
      window.location.href = checkoutUrl;
    }
  }, [checkoutUrl]);

  // Fetch cart when page loads
  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  //  Remove Item
  const removeItemHandler = (productId) => {
    dispatch(removeFromCart(productId));
    toast.success("Item delete successfully!");
  };

  //  Quantity Change (backend increment logic fix)
  const quantityChangeHandler = (productId, quantity) => {
    dispatch(updateCart({ productId, quantity }));
    toast.success("Quantity updated successfully!");
  };

  //  Clear Cart
  const clearCartHandler = () => {
    dispatch(clearCart());
    toast.success("Cart Cleared successfully!");
  };

  //  Checkout
  // const checkoutHandler = () => {
  //   navigateTo("/checkout");
  // };

  if (loading) return <Loader />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 5 }, px: { xs: 2, md: 3 } }}>
      {/* ================= CART - Desktop Table ================= */}
      <Box sx={{ display: { xs: "none", md: "block" } }}>
        <TableContainer component={Paper} elevation={0}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell align="right">Subtotal</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {cartItems?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    Your cart is empty
                  </TableCell>
                </TableRow>
              ) : (
                cartItems?.map((item) => (
                  <TableRow key={item?._id}>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={2}>
                        <IconButton
                          color="error"
                          onClick={() => removeItemHandler(item?.productId?._id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                        <img
                          src={item?.productId?.images?.[0].url}
                          alt={item?.productId?.title}
                          width="50"
                        />
                      </Box>
                    </TableCell>
                    <TableCell>${item?.price}</TableCell>
                    <TableCell>
                      <Select
                        size="small"
                        value={item?.quantity}
                        onChange={(e) =>
                          quantityChangeHandler(
                            item?.productId?._id,
                            Number(e.target.value),
                          )
                        }
                      >
                        {[...Array(item?.productId?.stock).keys()].map((x) => (
                          <MenuItem key={x + 1} value={x + 1}>
                            {x + 1}
                          </MenuItem>
                        ))}
                      </Select>
                    </TableCell>
                    <TableCell align="right">
                      ${item?.price * item?.quantity}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* ================= CART - Mobile Cards ================= */}
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        {cartItems?.length === 0 ? (
          <Paper sx={{ p: 3, textAlign: "center" }}>
            <Typography>Your cart is empty</Typography>
          </Paper>
        ) : (
          cartItems?.map((item) => (
            <Card key={item?._id} sx={{ mb: 2, p: 2 }}>
              <Box display="flex" gap={2}>
                <img
                  src={item?.productId?.images?.[0].url}
                  alt={item?.productId?.title}
                  style={{ width: "80px", height: "80px", objectFit: "contain", borderRadius: "8px", backgroundColor: "#f5f5f5" }}
                />
                <Box flex={1}>
                  <Typography fontWeight={600} fontSize="0.95rem" noWrap>
                    {item?.productId?.title}
                  </Typography>
                  <Typography color="error" fontWeight={600} sx={{ mt: 0.5 }}>
                    ${item?.price}
                  </Typography>
                  <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
                    <Select
                      size="small"
                      value={item?.quantity}
                      onChange={(e) =>
                        quantityChangeHandler(
                          item?.productId?._id,
                          Number(e.target.value),
                        )
                      }
                      sx={{ minWidth: 70 }}
                    >
                      {[...Array(item?.productId?.stock).keys()].map((x) => (
                        <MenuItem key={x + 1} value={x + 1}>
                          {x + 1}
                        </MenuItem>
                      ))}
                    </Select>
                    <Typography fontWeight={600}>
                      ${item?.price * item?.quantity}
                    </Typography>
                    <IconButton
                      color="error"
                      size="small"
                      onClick={() => removeItemHandler(item?.productId?._id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            </Card>
          ))
        )}
      </Box>

      {/*  BUTTONS  */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        gap={2}
        sx={{ mt: 3 }}
      >
        <Button variant="outlined" onClick={() => navigateTo("/")} fullWidth sx={{ display: { sm: "none" } }}>
          Return To Shop
        </Button>
        <Button variant="outlined" onClick={() => navigateTo("/")} sx={{ display: { xs: "none", sm: "inline-flex" } }}>
          Return To Shop
        </Button>

        {cartItems?.length > 0 && (
          <>
            <Button variant="outlined" color="error" onClick={clearCartHandler} fullWidth sx={{ display: { sm: "none" } }}>
              Clear Cart
            </Button>
            <Button variant="outlined" color="error" onClick={clearCartHandler} sx={{ display: { xs: "none", sm: "inline-flex" } }}>
              Clear Cart
            </Button>
          </>
        )}
      </Box>

      {/*  TOTAL CARD  */}
      <Box display="flex" justifyContent={{ xs: "center", md: "flex-end" }} sx={{ mt: 4, mb: 4 }}>
        <Card sx={{ width: { xs: "100%", sm: 350 } }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Cart Total
            </Typography>

            <Box display="flex" justifyContent="space-between">
              <Typography>Subtotal:</Typography>
              <Typography>${totalPrice}</Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between">
              <Typography>Shipping:</Typography>
              <Typography>Free</Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between">
              <Typography fontWeight="bold">Total:</Typography>
              <Typography fontWeight="bold">${totalPrice}</Typography>
            </Box>

            <Button
              fullWidth
              variant="contained"
              color="error"
              sx={{ mt: 3 }}
              onClick={handleCheckout}
              disabled={cartItems.length === 0 || checkoutLoading}
            >
              {checkoutLoading ? "Processing..." : "Checkout"}
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default CartPage;

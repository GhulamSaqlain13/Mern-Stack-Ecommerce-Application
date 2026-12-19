import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useToast } from "../context/ToastContext";
import { clearError, clearMessage } from "../app/slices/userSlice";
import { clearError as clearProductError } from "../app/slices/productSlice";
import { clearError as clearCartError } from "../app/slices/cartSlice";

const useToastNotification = () => {
  const dispatch = useDispatch();
  const toast = useToast();

  // User state
  const { error: userError, message: userMessage } = useSelector(
    (state) => state.user
  );

  // Product state
  const { error: productError } = useSelector((state) => state.products);

  // Cart state
  const { error: cartError } = useSelector((state) => state.cart);

  // Order state
  const { error: orderError } = useSelector((state) => state.order || {});

  // Track shown messages to prevent duplicates
  const shownMessages = useRef(new Set());

  // User error
  useEffect(() => {
    if (userError && !shownMessages.current.has(userError)) {
      shownMessages.current.add(userError);
      toast.error(userError);
      dispatch(clearError());
      setTimeout(() => shownMessages.current.delete(userError), 3000);
    }
  }, [userError, dispatch, toast]);

  // User success message
  useEffect(() => {
    if (userMessage && !shownMessages.current.has(userMessage)) {
      shownMessages.current.add(userMessage);
      toast.success(userMessage);
      dispatch(clearMessage());
      setTimeout(() => shownMessages.current.delete(userMessage), 3000);
    }
  }, [userMessage, dispatch, toast]);

  // Product error
  useEffect(() => {
    if (productError && !shownMessages.current.has(productError)) {
      shownMessages.current.add(productError);
      toast.error(productError);
      dispatch(clearProductError());
      setTimeout(() => shownMessages.current.delete(productError), 3000);
    }
  }, [productError, dispatch, toast]);

  // Cart error
  useEffect(() => {
    if (cartError && !shownMessages.current.has(cartError)) {
      shownMessages.current.add(cartError);
      toast.error(cartError);
      dispatch(clearCartError());
      setTimeout(() => shownMessages.current.delete(cartError), 3000);
    }
  }, [cartError, dispatch, toast]);

  // Order error
  useEffect(() => {
    if (orderError && !shownMessages.current.has(orderError)) {
      shownMessages.current.add(orderError);
      toast.error(orderError);
      setTimeout(() => shownMessages.current.delete(orderError), 3000);
    }
  }, [orderError, toast]);
};

export default useToastNotification;

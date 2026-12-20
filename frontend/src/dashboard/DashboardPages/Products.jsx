import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Avatar,
  Chip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  clearError,
  clearMessage,
} from "../../app/slices/productSlice";

import { useToast } from "../../context/ToastContext";
import TableSkeleton from "../../components/skeletons/TableSkeleton";

const PlusIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const cardStyles = {
  bgcolor: "#FFFFFF",
  border: "1px solid #EEECEA",
  borderRadius: "24px",
  p: { xs: "20px 24px", md: "28px 32px" },
  boxSizing: "border-box",
};

const Products = () => {
  const [editId, setEditId] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  const dispatch = useDispatch();
  const toast = useToast();

  const { products, loading, error, message } = useSelector(
    (state) => state.products
  );

  const [open, setOpen] = useState(false);

  const handleEdit = (product) => {
    setIsEdit(true);
    setEditId(product._id);

    setFormData({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
    });

    setOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProduct(id));
    }
  };

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  const [images, setImages] = useState([]);

  const handleOpen = () => {
    setIsEdit(false);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setIsEdit(false);
    setEditId(null);

    setFormData({
      title: "",
      description: "",
      price: "",
      category: "",
      stock: "",
    });

    setImages([]);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmitProduct = () => {
    const data = new FormData();

    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("category", formData.category);
    data.append("stock", formData.stock);

    images.forEach((img) => {
      data.append("images", img);
    });

    if (isEdit) {
      dispatch(updateProduct({ id: editId, data }));
    } else {
      dispatch(createProduct(data));
    }
  };

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (message) {
      toast.success(message);
      handleClose();
      dispatch(getAllProducts());
      dispatch(clearMessage());
    }
  }, [message, dispatch]);

  return (
    <>
      {loading ? (
        <TableSkeleton columns={6} rows={5} hasAvatar={true} />
      ) : (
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
                Products
              </Typography>
              <Typography
                sx={{
                  margin: 0,
                  fontSize: "15px",
                  color: "#57534E",
                }}
              >
                Manage your store products and inventory.
              </Typography>
            </Box>
            <Button
              onClick={handleOpen}
              variant="contained"
              startIcon={<PlusIcon />}
              sx={{
                height: "44px",
                px: "20px",
                borderRadius: "999px",
                bgcolor: "#C8312F",
                fontSize: "14px",
                fontWeight: 600,
                color: "#FFFFFF",
                textTransform: "none",
                boxShadow: "0 10px 24px -10px rgba(200,49,47,.5)",
                "&:hover": {
                  bgcolor: "#a82826",
                  boxShadow: "0 10px 24px -10px rgba(200,49,47,.7)",
                },
              }}
            >
              Create Product
            </Button>
          </Box>

          {/* Products Table */}
          <Box sx={cardStyles}>
            <TableContainer>
              <Table sx={{ minWidth: 650 }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "#57534E" }}>Image</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: "#57534E" }}>Title</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: "#57534E" }}>Category</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: "#57534E" }}>Price</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: "#57534E" }}>Stock</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: "#57534E" }} align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {products?.map((product) => (
                    <TableRow
                      key={product._id}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                        "&:hover": { bgcolor: "#FAFAF9" },
                      }}
                    >
                      <TableCell>
                        <Avatar
                          variant="rounded"
                          src={product.images?.[0]?.url || "/placeholder.png"}
                          alt={product.title}
                          sx={{ width: 50, height: 50, bgcolor: "#f2f2f2" }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontWeight: 500, color: "#0F0F10" }}>
                          {product.title}
                        </Typography>
                        <Typography sx={{ fontSize: "12px", color: "#57534E", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {product.description}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={product.category || "Uncategorized"}
                          size="small"
                          sx={{
                            bgcolor: "#F5F5F4",
                            color: "#57534E",
                            fontWeight: 500,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontWeight: 600, color: "#C8312F" }}>
                          ${product.price}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                          size="small"
                          sx={{
                            bgcolor: product.stock > 0 ? "#E8F5E9" : "#FFEBEE",
                            color: product.stock > 0 ? "#2E7D32" : "#C62828",
                            fontWeight: 500,
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <IconButton
                          size="small"
                          onClick={() => handleEdit(product)}
                          sx={{
                            color: "#57534E",
                            "&:hover": { bgcolor: "#E3F2FD", color: "#1976D2" },
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(product._id)}
                          disabled={loading}
                          sx={{
                            color: "#57534E",
                            ml: 1,
                            "&:hover": { bgcolor: "#FFEBEE", color: "#C62828" },
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            {products?.length === 0 && (
              <Box
                sx={{
                  textAlign: "center",
                  py: 8,
                  color: "#57534E",
                }}
              >
                <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>
                  No products yet
                </Typography>
                <Typography sx={{ fontSize: "14px", mt: 1 }}>
                  Click "Create Product" to add your first product.
                </Typography>
              </Box>
            )}
          </Box>

          {/* Dialog */}
          <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
            PaperProps={{
              sx: {
                borderRadius: "24px",
                p: 1,
              },
            }}
          >
            <DialogTitle
              sx={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                fontSize: "22px",
              }}
            >
              {isEdit ? "Update Product" : "Create Product"}
            </DialogTitle>

            <DialogContent>
              <TextField
                label="Title"
                name="title"
                fullWidth
                margin="normal"
                value={formData.title}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                  },
                }}
              />

              <TextField
                label="Description"
                name="description"
                fullWidth
                multiline
                rows={3}
                margin="normal"
                value={formData.description}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                  },
                }}
              />

              <TextField
                label="Price"
                name="price"
                type="number"
                fullWidth
                margin="normal"
                value={formData.price}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                  },
                }}
              />

              <TextField
                label="Category"
                name="category"
                fullWidth
                margin="normal"
                value={formData.category}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                  },
                }}
              />

              <TextField
                label="Stock"
                name="stock"
                type="number"
                fullWidth
                margin="normal"
                value={formData.stock}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                  },
                }}
              />

              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  border: "2px dashed #E7E5E4",
                  borderRadius: "12px",
                  textAlign: "center",
                }}
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                  id="image-upload"
                />
                <label htmlFor="image-upload">
                  <Button
                    component="span"
                    sx={{
                      color: "#57534E",
                      textTransform: "none",
                      "&:hover": { bgcolor: "#F5F5F4" },
                    }}
                  >
                    Click to upload images
                  </Button>
                </label>
                {images.length > 0 && (
                  <Typography sx={{ mt: 1, fontSize: "13px", color: "#57534E" }}>
                    {images.length} file(s) selected
                  </Typography>
                )}
              </Box>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 1 }}>
              <Button
                onClick={handleClose}
                sx={{
                  borderRadius: "999px",
                  px: 3,
                  textTransform: "none",
                  fontWeight: 500,
                  color: "#57534E",
                }}
              >
                Cancel
              </Button>

              <Button
                variant="contained"
                onClick={handleSubmitProduct}
                disabled={loading}
                sx={{
                  borderRadius: "999px",
                  px: 3,
                  textTransform: "none",
                  fontWeight: 600,
                  bgcolor: "#C8312F",
                  "&:hover": { bgcolor: "#a82826" },
                }}
              >
                {loading ? (
                  <CircularProgress size={24} sx={{ color: "#fff" }} />
                ) : isEdit ? (
                  "Update"
                ) : (
                  "Create"
                )}
              </Button>
            </DialogActions>
          </Dialog>
        </>
      )}
    </>
  );
};

export default Products;

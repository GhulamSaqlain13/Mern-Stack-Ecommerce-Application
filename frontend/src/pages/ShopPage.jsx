import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Box,
  Container,
  Grid,
  Typography,
  Slider,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Pagination,
  CircularProgress,
  Divider,
  Drawer,
  IconButton,
  Button,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import {
  filterProduct,
  getAllProducts,
  getCategories,
} from "../app/slices/productSlice";
import ProductCard from "../components/ProductCard";
import ProductGridSkeleton from "../components/skeletons/ProductGridSkeleton";

const ShopPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { products, categories, loading, catLoading, totalPages } = useSelector(
    (state) => state.products,
  );

  // Get category from URL params
  const categoryFromUrl = searchParams.get("category");

  const [filters, setFilters] = useState({
    category: categoryFromUrl ? [categoryFromUrl] : [],
    price: [0, 500],
    sort: "createdAt",
    order: "desc",
    page: 1,
  });

  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  // Update filters when URL category changes
  useEffect(() => {
    if (categoryFromUrl) {
      setFilters((prev) => ({
        ...prev,
        category: [categoryFromUrl],
        page: 1,
      }));
    }
  }, [categoryFromUrl]);

  // initial Load=> Fetch Categories
  useEffect(() => {
    dispatch(getCategories());
    dispatch(getAllProducts());
  }, [dispatch]);

  //  Filter => Fetch Products when filters change
  useEffect(() => {
    const params = {
      category: filters.category.join(","),
      minPrice: filters.price[0],
      maxPrice: filters.price[1],
      sort: filters.sort,
      order: filters.order,
      page: filters.page,
      limit: 6,
    };
    dispatch(filterProduct(params));
  }, [filters, dispatch]);
  const handleCategoryToggle = (cat) => {
    const currentIndex = filters.category.indexOf(cat);
    const newChecked = [...filters.category];
    if (currentIndex === -1) newChecked.push(cat);
    else newChecked.splice(currentIndex, 1);

    setFilters({ ...filters, category: newChecked, page: 1 });
  };
  const handlePriceChange = (event, newValue) => {
    setFilters({ ...filters, price: newValue, page: 1 });
  };

  const handleSortChange = (e) => {
    setFilters({ ...filters, sort: e.target.value, page: 1 });
  };

  // Filter content component (reused in sidebar and drawer)
  const FilterContent = () => (
    <>
      <Typography variant="subtitle1" fontWeight="600">
        Categories
      </Typography>
      {catLoading ? (
        <CircularProgress size={20} />
      ) : (
        <FormGroup sx={{ mb: 3 }}>
          {categories.map((cat) => (
            <FormControlLabel
              key={cat}
              control={
                <Checkbox
                  size="small"
                  checked={filters.category.includes(cat)}
                  onChange={() => handleCategoryToggle(cat)}
                />
              }
              label={cat}
            />
          ))}
        </FormGroup>
      )}

      <Typography variant="subtitle1" fontWeight="600" gutterBottom>
        Price Range
      </Typography>
      <Slider
        value={filters.price}
        onChange={handlePriceChange}
        valueLabelDisplay="auto"
        min={0}
        max={500}
        sx={{ color: "primary.main" }}
      />
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="body2">${filters.price[0]}</Typography>
        <Typography variant="body2">${filters.price[1]}</Typography>
      </Box>

      <FormControl fullWidth size="small">
        <InputLabel>Sort By</InputLabel>
        <Select value={filters.sort} label="Sort By" onChange={handleSortChange}>
          <MenuItem value="createdAt">Newest First</MenuItem>
          <MenuItem value="price">Price</MenuItem>
          <MenuItem value="title">Name</MenuItem>
        </Select>
      </FormControl>
    </>
  );

  return (
    <Box sx={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 3 } }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Home / Shop
          </Typography>
          {/* Mobile Filter Button */}
          <Button
            startIcon={<FilterListIcon />}
            onClick={() => setFilterDrawerOpen(true)}
            sx={{ display: { xs: "flex", md: "none" } }}
          >
            Filters
          </Button>
        </Box>

        {/* Mobile Filter Drawer */}
        <Drawer
          anchor="left"
          open={filterDrawerOpen}
          onClose={() => setFilterDrawerOpen(false)}
          PaperProps={{ sx: { width: "280px", p: 2 } }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h6" fontWeight="bold">Filters</Typography>
            <IconButton onClick={() => setFilterDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <FilterContent />
          <Button
            fullWidth
            variant="contained"
            color="error"
            sx={{ mt: 3 }}
            onClick={() => setFilterDrawerOpen(false)}
          >
            Apply Filters
          </Button>
        </Drawer>

        <Grid container spacing={2}>
          {/* Desktop Sidebar */}
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{ display: { xs: "none", md: "block" } }}
          >
            <Box
              bgcolor="#fff"
              borderRadius={2}
              p={2}
              sx={{ position: "sticky", top: 20 }}
            >
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Filters
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <FilterContent />
            </Box>
          </Grid>

          {/* Products Grid */}
          <Grid size={{ xs: 12, md: 9 }}>
            <Box bgcolor="#fff" borderRadius={2} p={2}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Products
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {loading ? (
                <ProductGridSkeleton count={6} />
              ) : (
                <Grid container spacing={{ xs: 2, md: 4 }}>
                  {products?.map((product) => (
                    <Grid size={{ xs: 6, sm: 6, md: 4 }} key={product._id}>
                      <ProductCard product={product} />
                    </Grid>
                  ))}
                </Grid>
              )}
              <Box sx={{ mt: 5, display: "flex", justifyContent: "center" }}>
                <Pagination
                  count={totalPages}
                  page={filters.page}
                  onChange={(e, value) => setFilters({ ...filters, page: value })}
                  color="primary"
                  size="small"
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ShopPage;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Thunk to fetch both products and categories
export const fetchProductsAndCategories = createAsyncThunk(
  'products/fetchProductsAndCategories',
  async (_, { rejectWithValue }) => {
    try {
      // Fetch products
      const productsRes = await axios.get('https://dummyjson.com/products?limit=10000');
      const products = productsRes.data.products;

      // Fetch categories with dynamic extraction fallback
      let categories = [];
      try {
        const categoriesRes = await axios.get('https://dummyjson.com/products/category-list');
        categories = categoriesRes.data;
      } catch (catErr) {
        console.warn('Failed to fetch categories list, extracting dynamically:', catErr);
        categories = Array.from(new Set(products.map((p) => p.category)));
      }

      return { products, categories };
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to fetch storefront data');
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    categories: [],
    loading: true,
    error: null,
    selectedCategory: '',
    searchQuery: '',
    sortOption: 'default',
  },
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSortOption: (state, action) => {
      state.sortOption = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsAndCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsAndCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.categories = action.payload.categories;
      })
      .addCase(fetchProductsAndCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch data';
      });
  },
});

export const { setSelectedCategory, setSearchQuery, setSortOption } = productsSlice.actions;
export default productsSlice.reducer;

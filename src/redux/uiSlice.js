import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isCartOpen: false,
    isWishlistOpen: false,
    selectedProduct: null,
    isAuthOpen: false,
    isMobileMenuOpen: false,
  },
  reducers: {
    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },
    setCartOpen: (state, action) => {
      state.isCartOpen = action.payload;
    },
    toggleWishlistOpen: (state) => {
      state.isWishlistOpen = !state.isWishlistOpen;
    },
    setWishlistOpen: (state, action) => {
      state.isWishlistOpen = action.payload;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    toggleAuth: (state) => {
      state.isAuthOpen = !state.isAuthOpen;
    },
    setAuthOpen: (state, action) => {
      state.isAuthOpen = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setMobileMenuOpen: (state, action) => {
      state.isMobileMenuOpen = action.payload;
    },
  },
});

export const { 
  toggleCart, 
  setCartOpen, 
  toggleWishlistOpen, 
  setWishlistOpen, 
  setSelectedProduct,
  toggleAuth,
  setAuthOpen,
  toggleMobileMenu,
  setMobileMenuOpen
} = uiSlice.actions;
export default uiSlice.reducer;

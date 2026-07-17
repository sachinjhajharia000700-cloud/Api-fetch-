import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './themeSlice';
import cartReducer from './cartSlice';
import productsReducer from './productsSlice';
import uiReducer from './uiSlice';
import wishlistReducer from './wishlistSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    cart: cartReducer,
    products: productsReducer,
    ui: uiReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
  },
});

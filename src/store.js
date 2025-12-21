import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./features/Products/ProductsSlice";
import categoriesReducer from "./features/categories/categoriesSlice";
import productReducer from "./features/product/productSlice";
import authReducer from "./features/auth/authSlice";
import wishlistReducer from "./features/wishlist/wishlistSlice";
import cartReducer from "./features/cart/cartSlice";
import paymentReducer from "./features/Payment/paymentSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    product: productReducer,
    categories: categoriesReducer,
    wishlist: wishlistReducer,
    cart: cartReducer,
    payment: paymentReducer,
  },
});

import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productsSlice";
import cartReducer from "../features/cart/cartsSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";

const loggerMiddleware = (storeAPI) => (next) => (action) => {
  console.log("Redux Action:", action.type);
  return next(action);
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware)
});

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "assignment12_cart",
    JSON.stringify(state.cart.items)
  );

  localStorage.setItem(
    "assignment12_user",
    JSON.stringify(state.auth.user)
  );

  localStorage.setItem(
    "assignment12_orders",
    JSON.stringify(state.orders.orders)
  );
});
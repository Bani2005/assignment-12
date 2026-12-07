import { createSlice, nanoid } from "@reduxjs/toolkit";

const loadOrders = () => {
  try {
    const savedOrders = localStorage.getItem("assignment12_orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  } catch {
    return [];
  }
};

const initialState = {
  orders: loadOrders(),
  status: "idle",
  error: null
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    placeOrder: {
      reducer: (state, action) => {
        state.orders.unshift(action.payload);
        state.status = "succeeded";
        state.error = null;
      },

      prepare: ({ items, subtotal, discount, tax, total, user }) => ({
        payload: {
          id: nanoid(),
          orderNumber: `ORD-${Date.now()}`,
          items,
          subtotal,
          discount,
          tax,
          total,
          customer: user,
          date: new Date().toISOString(),
          status: "Confirmed"
        }
      })
    },

    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;
      const order = state.orders.find(
        (item) => item.id === id
      );

      if (order) {
        order.status = status;
      }
    },

    cancelOrder: (state, action) => {
      const order = state.orders.find(
        (item) => item.id === action.payload
      );

      if (order && order.status === "Confirmed") {
        order.status = "Cancelled";
      }
    },

    clearOrders: (state) => {
      state.orders = [];
      state.status = "idle";
    }
  }
});

export const {
  placeOrder,
  updateOrderStatus,
  cancelOrder,
  clearOrders
} = ordersSlice.actions;

export const selectAllOrders = (state) => state.orders.orders;

export const selectOrderById = (state, orderId) =>
  state.orders.orders.find((order) => order.id === orderId);

export const selectOrderStatus = (state) => state.orders.status;

export default ordersSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const loadUser = () => {
  try {
    const savedUser = localStorage.getItem("assignment12_user");
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
};

const initialState = {
  user: loadUser(),
  isAuthenticated: Boolean(loadUser()),
  error: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    login: (state, action) => {
      const { email, password, name } = action.payload;

      if (!email || !password) {
        state.error = "Please enter email and password";
        return;
      }

      state.user = {
        name: name || email.split("@")[0],
        email
      };

      state.isAuthenticated = true;
      state.error = null;
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },

    clearAuthError: (state) => {
      state.error = null;
    },

    updateUser: (state, action) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload
        };
      }
    }
  }
});

export const {
  login,
  logout,
  clearAuthError,
  updateUser
} = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.user;

export const selectIsAuthenticated = (state) =>
  state.auth.isAuthenticated;

export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
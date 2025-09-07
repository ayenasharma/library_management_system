import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api";

export const login = createAsyncThunk("auth/login", async (formData) => {
  const { data } = await API.post("/auth/login", formData);
  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);
  return data;
});

export const register = createAsyncThunk("auth/register", async (formData) => {
  const { data } = await API.post("/auth/register", formData);
  return data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: localStorage.getItem("token") || null,
    role: localStorage.getItem("role") || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.role = null;
      localStorage.clear();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.role = action.payload.role;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = "Login failed";
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;

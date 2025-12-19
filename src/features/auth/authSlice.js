import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { logIn, signUp } from "../../services/apiAuthentication";
const TOKEN = localStorage.getItem("token");
export const signup = createAsyncThunk(
  "auth/signup",
  async (values, thinkApi) => {
    try {
      const data = await signUp(values);
      return data;
    } catch (error) {
      return thinkApi.rejectWithValue({ message: error.message });
    }
  }
);
export const login = createAsyncThunk(
  "auth/login",
  async (values, thinkApi) => {
    try {
      const data = await logIn(values);
      return data;
    } catch (error) {
      return thinkApi.rejectWithValue({ message: error.message });
    }
  }
);
const initialState = {
  user: null,
  token: TOKEN || "",
  error: null,
  status: "idle",
  message: "",
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: function (state) {
      state.user = null;
      state.token = "";
      localStorage.removeItem("token");
      state.status = "idle";
      state.error = null;
      state.message = "";
    },
  },
  extraReducers: function (builder) {
    builder.addCase(signup.pending, function (state) {
      state.status = "loading";
      state.error = null;
      state.message = "";
      //   state.token = null;
      //   state.user = null;
    });
    builder.addCase(signup.rejected, function (state, action) {
      state.status = "failed";
      state.error = action.payload?.message || "signup failed";
      state.message = action.payload.message;
      state.token = "";
      state.user = null;
    });
    builder.addCase(signup.fulfilled, function (state, action) {
      state.status = "succeeded";
      state.error = null;
      state.message = action.payload?.message;
      state.token = action.payload?.token;
      state.user = action.payload?.user;
    });
    builder.addCase(login.pending, function (state) {
      state.status = "loading";
      state.error = null;
      state.message = "";
      //   state.token = null;
      //   state.user = null;
    });
    builder.addCase(login.rejected, function (state, action) {
      state.status = "failed";
      state.error = action.payload?.message || "login failed";
      state.message = action.payload.message;
      state.token = "";
      state.user = null;
    });
    builder.addCase(login.fulfilled, function (state, action) {
      state.status = "succeeded";
      state.error = null;
      state.message = action.payload?.message;
      state.token = action.payload?.token;
      state.user = action.payload?.user;
      localStorage.setItem("token", action.payload?.token);
    });
  },
});
export const { logout } = authSlice.actions;
export default authSlice.reducer;

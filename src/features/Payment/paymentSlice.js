import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  status: "idle",
  error: null,
  data: null,
};
export const cashPayment = createAsyncThunk(
  "payment/cashPayment",
  async function ({ cartId, values }) {
    try {
      const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        values,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      // console.log(data);

      return data;
    } catch (error) {
      console.log(error);
      if (error) throw new Error(error.response.data.message);
    }
  }
);
const paymentSlice = createSlice({
  name: "payment",
  initialState,
  extraReducers: function (builder) {
    builder.addCase(cashPayment.pending, function (state) {
      state.status = "loading";
    });
    builder.addCase(cashPayment.rejected, function (state,action) {
      state.status = "failed";
      state.error = action.payload;
    });
     builder.addCase(cashPayment.fulfilled, function (state,action) {
      state.status = "succeeded";
      state.data = action.payload;
    });
  },
});
export default paymentSlice.reducer;

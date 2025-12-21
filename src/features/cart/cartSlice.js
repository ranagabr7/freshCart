import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async function (productId) {
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
          productId: productId,
        },
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      // console.log('api cart', data);

      return data;
    } catch (error) {
      console.log(error.response.data.message);
      if (error) throw new Error(error.response.data.message);
    }
  }
);
export const getLoggedUser = createAsyncThunk(
  "cart/getLoggedUser",
  async function () {
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      // console.log(data);

      return data;
    } catch (error) {
      console.log(error.response.data.message);
      if (error) throw new Error(error.response.data.message);
    }
  }
);
export const updateCartItem = createAsyncThunk(
  "cart/updateCartItem",
  async function ({ id, count }) {
    try {
      const { data } = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${id}`,
        {
          count: count,
        },
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      console.log(data);
      return data;
    } catch (error) {
      console.log(error.response.data.message);
      if (error) throw new Error(error.response.data.message);
    }
  }
);
export const deleteCartItem = createAsyncThunk(
  "cart/deleteCartItem",
  async function (id) {
    try {
      const { data } = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart/${id}`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      return data;
    } catch (error) {
      console.log(error.response.data.message);
      if (error) throw new Error(error.response.data.message);
    }
  }
);
const initialState = {
  cartId: null,
  products: [],
  numOfItems: 0,
  totalCartPrice: 0,
  status: "idle",
  error: null,
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  extraReducers: function (builder) {
    builder.addCase(addToCart.pending, function (state) {
      state.status = "loading";
    });
    builder.addCase(addToCart.rejected, function (state, action) {
      state.status = "failed";
      state.error = action.payload;
    });
    builder.addCase(addToCart.fulfilled, function (state, action) {
      state.status = "succeeded";
      state.cartId = action.payload.cartId;
      state.numOfItems = action.payload.numOfCartItems;
      state.products = action.payload.data.products;
      state.totalCartPrice = action.payload.data.totalCartPrice;
    });
    builder.addCase(getLoggedUser.pending, function (state) {
      state.status = "loading";
    });
    builder.addCase(getLoggedUser.rejected, function (state, action) {
      state.status = "failed";
      state.error = action.payload;
    });
    builder.addCase(getLoggedUser.fulfilled, function (state, action) {
      state.status = "succeeded";
      state.cartId = action.payload.data._id;
      state.products = action.payload.data.products;
      state.numOfItems = action.payload.numOfCartItems;
      state.totalCartPrice = action.payload.data.totalCartPrice;
    });
    builder.addCase(updateCartItem.pending, function (state) {
      state.status = "loading";
    });
    builder.addCase(updateCartItem.rejected, function (state, action) {
      state.status = "failed";
      state.error = action.payload;
    });
    builder.addCase(updateCartItem.fulfilled, function (state, action) {
      state.status = "succeeded";
      state.cartId = action.payload.data._id;
      state.products = action.payload.data.products;
      state.numOfItems = action.payload.numOfCartItems;
      state.totalCartPrice = action.payload.data.totalCartPrice;
    });
    builder.addCase(deleteCartItem.pending, function (state) {
      state.status = "loading";
    });
    builder.addCase(deleteCartItem.rejected, function (state, action) {
      state.status = "failed";
      state.error = action.payload;
    });
    builder.addCase(deleteCartItem.fulfilled, function (state, action) {
      state.status = "succeeded";
      state.cartId = action.payload.data._id;
      state.products = action.payload.data.products;
      state.numOfItems = action.payload.numOfCartItems;
      state.totalCartPrice = action.payload.data.totalCartPrice;
    });
  },
});
export default cartSlice.reducer;

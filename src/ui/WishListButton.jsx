import React, { useEffect } from "react";
import { HiOutlineHeart } from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  getAllWishlist,
  removeFromWishlist,
} from "../features/wishlist/wishlistSlice";
import toast from "react-hot-toast";
export default function WishListButton({ productId }) {
  // console.log(productId);
  const { data, message, status } = useSelector((state) => state.wishlist);
  // console.log(data);
  const dispatch = useDispatch();
  const wishlistproductId = Array.isArray(data)
    ? data.map((item) => item.id)
    : [];
  // console.log(wishlistproductId);
  const isInWishlist = wishlistproductId?.includes(productId);
  // console.log(isInWishlist);

  function handleToggleWishlist(e) {
    e.stopPropagation();
    if (!localStorage.getItem("token")) {
      toast.error("You must be logged in to add to wishlist");
      return;
    }
    if (isInWishlist) {
      dispatch(removeFromWishlist(productId));
      toast.success(message || "Removed from wishlist");
    } else {
      dispatch(addToWishlist(productId));
      if (status === "succeeded") {
        toast.success(message || "Added to wishlist");
      } else if (status === "failed") {
        toast.error("Failed to add to wishlist");
      }
    }
  }

  return (
    <button
      className="absolute top-1 right-1"
      onClick={(e) => handleToggleWishlist(e)}
    >
      <span>
        <HiOutlineHeart
          className={`cursor-pointer text-2xl font-bold ${
            isInWishlist ? "fill-red-600 text-red-600" : ""
          }`}
        />
      </span>
    </button>
  );
}

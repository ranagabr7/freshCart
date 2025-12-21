import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllWishlist } from "./wishlistSlice";
import { formateCurrency } from "../../utils/healpers";
import Spinner from "../../ui/Spinner";
import WishListButton from "../../ui/WishListButton";
import { addToCart } from "../cart/cartSlice";
import toast from "react-hot-toast";

export default function Wishlist() {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.wishlist);
  function handleAddProduct(id) {
    try {
      dispatch(addToCart(id));
      toast.success("Product added to cart");
    } catch (error) {
      toast.error("Failed to add product to cart");
      console.error("Error adding product to cart:", error);
    }
  }

  useEffect(
    function () {
      dispatch(getAllWishlist());
    },
    [dispatch]
  );
  if (status === "loading") {
    return <Spinner />;
  }
  if (data.length === 0) {
    return (
      <h1 className="text-2xl text-center font-bold text-gray-700 capitalize">
        Your wishlist is empty 🧐
      </h1>
    );
  }

  return (
    <div>
      <div className="cards">
        {data?.map((product) => (
          <div
            className="relative w-full max-w-sm rounded-md border border-gray-200 bg-white px-2 shadow-sm transition-colors duration-1000 hover:border-green-400"
            key={product.id}
          >
            <WishListButton productId={product.id} />
            <div>
              {/* image */}
              <div>
                <img
                  className="w-full rounded-t-lg p-3"
                  src={product?.imageCover}
                  alt={
                    product?.name || product?.title
                      ? product?.title.split(" ").slice(0, 2).join(" ")
                      : ""
                  }
                />
              </div>
              {/* head content */}
              <div className="px-4 pb-3">
                <div>
                  {product?.title
                    ? product?.title.split(" ").slice(0, 2).join(" ")
                    : ""}
                </div>
                {/* rating and price */}
                <div className="mt-4 flex w-full items-center justify-between gap-2">
                  <div className="flex items-center">
                    <span className="rounded-sm bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-[var(--main-color)]">
                      {product.ratingsAverage}
                    </span>
                  </div>
                  <span className="text-lg font-bold text-gray-700">
                    {formateCurrency(product.price)}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleAddProduct(product.id)}
              type="button"
              className="mt-3 mb-2 w-full rounded-lg bg-[var(--main-color)] px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-green-700 focus:ring-0 focus:ring-green-300 focus:outline-none"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

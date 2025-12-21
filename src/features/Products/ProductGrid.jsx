import React from "react";
import WishListButton from "../../ui/WishListButton";
import { formateCurrency } from "../../utils/healpers";
import { HiMiniStar } from "react-icons/hi2";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import SpinnerMini from "../../ui/SpinnerMini";
export default function ProductGrid({ data, handleAddProduct }) {
  const navigate = useNavigate();
  function onAddProduct(id) {
    try {
      handleAddProduct(id);
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  }

  return (
    <div className="cards">
      {data?.map((product) => (
        <div
          key={product.id}
          className="relative w-full max-w-sm rounded-sm border border-gray-200 bg-white px-2 shadow-sm transition-colors duration-1000 hover:border-green-500"
        >
          <WishListButton productId={product.id} />
          <div onClick={() => navigate(`/product/${product.id}`)}>
            <div>
              <img
                src={product?.imageCover}
                alt={product.title.split(" ").slice(0, 4).join(" ")}
              />
            </div>
            <div>
              <div>
                <h3 className="text-sm font-semibold tracking-tight mt-4 text-gray-600">
                  {product.title.split(" ").slice(0, 3).join(" ")}
                </h3>
              </div>
              {/* rating and price */}
              <div className="mt-4 flex w-full items-center space-x-2 justify-evenly gap-2">
                <div className="flex items-center">
                  <span className="flex items-center justify-center space-x-1 rounded-sm bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-[var(--main-color)]">
                    <span>
                      <HiMiniStar />
                    </span>
                    <span> {product.ratingsAverage}</span>
                  </span>
                </div>
                <span className="text-lg font-semibold text-gray-600">
                  {formateCurrency(product.price)}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => onAddProduct(product.id)}
            type="button"
            className="mt-3 mb-2 w-full rounded-lg bg-[var(--main-color)] px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-green-700 focus:ring-0 focus:ring-green-300 focus:outline-none"
          >
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}

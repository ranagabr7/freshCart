import React from "react";
import WishListButton from "../../ui/WishListButton";

export default function ProductGrid({ data }) {
  console.log(data);

  return (
    <div className="cards">
      {data?.map((product) => (
        <div
          key={product.id}
          className="relative w-full max-w-sm rounded-sm border border-gray-200 bg-white px-2 shadow-sm transition-colors duration-1000 hover:border-green-500"
        >
          <WishListButton />
          <div>
            <div>
              <img src="" alt="img" />
            </div>
            <div>
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-gray-700">
                  {/* {product.title.split(" ").slice(0, 2).join(" ")} */}
                  Product Title
                </h3>
              </div>
              {/* rating and price */}
              <div className="mt-4 flex w-full items-center justify-between gap-2">
                <div className="flex items-center">
                  <span className="rounded-sm bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-[var(--main-color)]">
                    {/* {product.ratingsAverage} */}
                    rating
                  </span>
                </div>
                <span className="text-lg font-bold text-gray-700">
                  {/* {formateCurrency(product.price)} */}
                  100$
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="mt-3 mb-2 w-full rounded-lg bg-[var(--main-color)] px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-green-700 focus:ring-0 focus:ring-green-300 focus:outline-none"
          >
            Add To Cart
          </button>
        </div>
      ))}
    </div>
  );
}

import React, { useEffect } from "react";
import { useParams } from "react-router";
import { formateCurrency } from "../../utils/healpers";
import { HiMiniStar } from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import { getProductById } from "./productSlice";
import WishListButton from "../../ui/WishListButton";
import Spinner from "../../ui/Spinner";
import { addToCart } from "../cart/cartSlice";
import toast from "react-hot-toast";
import SpinnerMini from "../../ui/SpinnerMini";

export default function Product() {
  const { id } = useParams();
  const { product, status } = useSelector((state) => state.product);
  const { status: cartStatus } = useSelector((state) => state.cart);
  const isCartStatusLoading = cartStatus === "loading";

  const dispatch = useDispatch();
  async function handleAddProduct(id) {
    const { payload: data } = await dispatch(addToCart(id));

    if (data) {
      toast.success(data.message);
    } else {
      toast.error("Faild add to cart");
    }
  }
  useEffect(
    function () {
      dispatch(getProductById(id));
    },
    [dispatch, id]
  );
  if (status === "loading") {
    return <Spinner />;
  }
  return (
    <div className="relative mt-24">
      <WishListButton productId={id} />
      <div className="flex flex-col items-center rounded-lg border border-gray-200 bg-white shadow-md md:flex-row">
        {/* image */}
        <div className="w-full overflow-hidden md:w-1/2">
          <img
            className="w-full rounded-t-lg object-cover md:rounded-none md:rounded-s-lg"
            src={product?.imageCover}
            alt={product?.title}
          />
        </div>
        {/* content */}
        <div className="flex w-full flex-col justify-between p-4 leading-normal md:w-2/3">
          <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-800">
            {product?.title.split(" ").slice(0, 2).join(" ")}
          </h3>
          <div>
            <p className="mb-3 font-normal text-gray-500">
              {product?.description}
            </p>
            <p className="text-[var(--main-color)]">{product?.category.name}</p>
          </div>
          <div>
            {/* rating and price */}
            <div className="mt-10 flex w-full items-center justify-between gap-2">
              <div className="flex items-center">
                <span className="flex items-center justify-center space-x-1 rounded-sm bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-[var(--main-color)]">
                  <span>
                    <HiMiniStar />
                  </span>
                  <span> {product?.ratingsAverage}</span>
                </span>
              </div>
              <span className="text-lg font-bold text-gray-700">
                {formateCurrency(product?.price)}
              </span>
            </div>
            {/* cart */}
            <div className="mt-20">
              <button
                onClick={() => handleAddProduct(id)}
                type="button"
                className="mb-3 w-full cursor-pointer rounded-lg bg-[var(--main-color)] px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-green-700 focus:ring-0 focus:ring-green-300 focus:outline-none"
              >
                {isCartStatusLoading ? <SpinnerMini /> : "Add to cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

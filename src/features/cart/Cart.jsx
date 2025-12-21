import React, { useEffect } from "react";
import CartDetails from "./CartDetails";
import OrderSummary from "./OrderSummary";
import { useDispatch, useSelector } from "react-redux";
import { getLoggedUser } from "./cartSlice";
import Spinner from "../../ui/Spinner";

export default function Cart() {
  const dispatch = useDispatch();
  const { products, status } = useSelector((state) => state.cart);

  useEffect(
    function () {
      dispatch(getLoggedUser());
    },
    [dispatch]
  );
  if (status === "loading") {
    return <Spinner />;
  }
  if (products.length === 0) {
    return (
      <h2 className="text-2xl text-center font-bold text-gray-700 capitalize">
        There is no product for this cart
      </h2>
    );
  }
  return (
    <div className="bg-white">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row">
        {/* cart details */}
        <div className="mt-5 mb-0 w-full border border-gray-100 bg-white px-2 py-4 md:mb-5 md:w-[70%] md:px-5">
          <CartDetails />
        </div>
        {/* order summary */}
        <div className="mb-5 md:mt-5 md:w-[30%]">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}

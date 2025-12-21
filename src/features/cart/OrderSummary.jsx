import React from "react";
import { useNavigate } from "react-router";
import { formateCurrency } from "../../utils/healpers";
import { useSelector } from "react-redux";

export default function OrderSummary() {
  const navigate = useNavigate();
  const { numOfItems, totalCartPrice ,cartId} = useSelector((state) => state.cart);
  return (
    <div>
      <div className="border border-gray-100 bg-white p-6">
        <h3 className="mb-2 text-xl font-bold tracking-tight text-gray-700">
          Order Summary:
        </h3>
        <p className="mb-3 font-bold text-gray-600">
          Total price :  
          <span className="text-green-600"> 
            {formateCurrency(totalCartPrice)}
          </span>
        </p>
        <p className="mb-3 font-bold text-gray-600">
          Num of cart item: <span>{numOfItems}</span>
        </p>
        <div className="flex flex-col items-center">
          <button
            className="mt-3 mb-2 w-full rounded-lg bg-red-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-red-700 focus:ring-0 focus:ring-red-300 focus:outline-none"
            onClick={() => navigate("/products")}
          >
            Back to Shop
          </button>
          <button
            className="mt-3 mb-2 w-full rounded-lg bg-green-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-green-700 focus:ring-0 focus:ring-green-300 focus:outline-none"
            onClick={() => navigate(`/payment/${cartId}`)}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

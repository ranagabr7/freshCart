import React from "react";
import Payment from "../features/Payment/Payment";

export default function PaymentPage() {
  return (
    <section className="mx-0 mb-8 mt-24 w-full px-5 md:mx-auto md:max-w-[80%] lg:max-w-[60%]">
      <div className="">
        <h1 className="mb-4 text-2xl font-semibold text-gray-600 uppercase text-center">
          personal data
        </h1>
        <Payment />
      </div>
    </section>
  );
}

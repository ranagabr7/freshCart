import React from "react";
import Signup from "../features/auth/Signup";

export default function SignupPage() {
  return (
    <main className="mx-0 mt-20 mb-10 w-full px-5 md:mx-auto md:max-w-[80%] lg:max-w-[50%] ">
      <h1 className="mb-4 text-2xl font-semibold text-gray-600 uppercase">
        Signup
      </h1>
      <Signup />
    </main>
  );
}

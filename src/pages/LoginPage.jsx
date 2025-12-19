import React from "react";
import Login from "../features/auth/Login";

export default function LoginPage() {
  return (
    <main className="mx-0 my-20 w-full px-5 md:mx-auto md:max-w-[80%] lg:max-w-[50%] ">
      <h1 className="mb-4 text-2xl font-semibold text-gray-600 uppercase">
        Login
      </h1>
      <Login />
    </main>
  );
}

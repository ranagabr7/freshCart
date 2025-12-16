import React from "react";
import { useNavigate } from "react-router";

export default function AuthIcon() {
  const navigate = useNavigate();
  return (
    <div>
      <button
        onClick={() => navigate("/login")}
        type="button"
        className="mx-4 cursor-pointer rounded-md border border-gray-500 px-3 py-1 text-center text-sm font-medium text-gray-700"
      >
        Login
      </button>
      <button
        onClick={() => navigate("/signup")}
        type="button"
        className="cursor-pointer rounded-md border border-gray-500 px-3 py-1 text-center text-sm font-medium text-gray-700"
      >
        Sign up
      </button>
    </div>
  );
}

import React from "react";
import { useNavigate } from "react-router";
import Logout from "../features/auth/Logout";
import { useSelector } from "react-redux";

export default function AuthIcon() {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  if (localStorage.getItem("token") !== null || token) return <Logout />;
  return (
    <div>
      <button
        onClick={() => navigate("/login")}
        type="button"
        className="mx-4 cursor-pointer rounded-md border border-gray-500 px-3 py-1 text-center text-sm font-medium text-gray-700 hover:bg-green-600 hover:text-white hover:border-green-600"
      >
        Login
      </button>
      <button
        onClick={() => navigate("/signup")}
        type="button"
        className="cursor-pointer rounded-md border border-gray-500 px-3 py-1 text-center text-sm font-medium text-gray-700 hover:bg-green-600 hover:text-white hover:border-green-600"
      >
        Sign up
      </button>
    </div>
  );
}

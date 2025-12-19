import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "./authSlice";

export default function Logout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  function handleLogout() {
    dispatch(logout());
    navigate("/login");
  }
  return (
    <button
      onClick={handleLogout}
      type="button"
      className="mx-4 cursor-pointer rounded-md border border-gray-500 px-3 py-1 text-center text-sm font-medium text-gray-700 hover:bg-green-600 hover:text-white hover:border-green-600"
    >
      Logout
    </button>
  );
}

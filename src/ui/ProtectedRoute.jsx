import React from "react";
import { useSelector } from "react-redux";
import LoginPage from "../pages/LoginPage";

export default function ProtectedRoute({ children }) {
  const { token } = useSelector((state) => state.auth);
  if (localStorage.getItem("token") === null || !token) return <LoginPage />;
  return <div>{children}</div>;
}

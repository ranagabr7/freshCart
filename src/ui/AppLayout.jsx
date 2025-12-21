import React, { useEffect } from "react";
import Header from "./Header";
import { Outlet } from "react-router";
import Footer from "./Footer";
import { useDispatch } from "react-redux";
import { getLoggedUser } from "../features/cart/cartSlice";

export default function AppLayout() {
  const token=localStorage.getItem("token");
  const dispatch = useDispatch();
  useEffect(() => {
    if (token) {
      dispatch(getLoggedUser());
    }
  }, [dispatch,token]);

  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto]">
      <Header />
      <main className="bg-gray-50">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

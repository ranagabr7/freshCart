import React from "react";
import Header from "./Header";
import { Outlet } from "react-router";
import Footer from "./Footer";

export default function AppLayout() {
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

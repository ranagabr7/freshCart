import React from "react";
import { createBrowserRouter } from "react-router";
import AppLayout from "./ui/AppLayout";
import ProductsPage from "./pages/ProductsPage";
import WishListPage from "./pages/WishListPage";

import CartPage from "./pages/CartPage";
import ErrorPage from "./pages/ErrorPage";
import { RouterProvider } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CatigoriesPage from "./pages/CatigoriesPage";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        { index: true, element: <ProductsPage /> },
        { path: "/products", element: <ProductsPage /> },
        {
          path: "/wishlist",
          element: <WishListPage />,
        },
        { path: "/categories", element: <CatigoriesPage /> },
        { path: "/cart", element: <CartPage /> },
        { path: "/login", element: <LoginPage /> },
        { path: "/signup", element: <SignupPage /> },
        { path: "*", element: <ErrorPage /> },
      ],
    },
  ]);
  return <RouterProvider router={router}></RouterProvider>;
}

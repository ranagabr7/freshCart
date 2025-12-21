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
import ProductPage from "./pages/ProductPage";
import ProtectedRoute from "./ui/ProtectedRoute";
import PaymentPage from "./pages/PaymentPage";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        { index: true, element: <ProductsPage /> },
        { path: "/products", element: <ProductsPage /> },
        { path: "/product/:id", element: <ProductPage /> },
        {
          path: "/wishlist",

          element: (
            <ProtectedRoute>
              <WishListPage />
            </ProtectedRoute>
          ),
        },
        {
          path: "/payment/:id",

          element: (
            <ProtectedRoute>
              <PaymentPage />
            </ProtectedRoute>
          ),
        },
        { path: "/categories", element: <CatigoriesPage /> },
        {
          path: "/cart",
          element: (
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          ),
        },
        { path: "/login", element: <LoginPage /> },
        { path: "/signup", element: <SignupPage /> },
        { path: "*", element: <ErrorPage /> },
      ],
    },
  ]);
  return <RouterProvider router={router}></RouterProvider>;
}

import React, { useState } from "react";
import Logo from "./Logo";
import { NavLink } from "react-router";
import AuthIcon from "./AuthIcon";
import { HiBars4 } from "react-icons/hi2";
import { useSelector } from "react-redux";

export default function Nav() {
  const { token } = useSelector((state) => state.auth);
  const { numOfItems } = useSelector((state) => state.cart);


  const [isOpen, setisOpen] = useState(false);
  function handleOpen() {
    setisOpen((open) => !open);
  }
  return (
    <nav className="fixed start-0 top-0 z-20 w-full bg-white">
      <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between p-4">
        <Logo />
        {/* toggle button */}
        <div className="flex space-x-3 md:order-2 md:space-x-0 rtl:space-x-reverse">
          <AuthIcon />

          <button
            onClick={handleOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-500 p-2 text-sm text-gray-500 hover:bg-gray-50 focus:ring-1 focus:ring-gray-50 focus:outline-none md:hidden"
          >
            <span>
              <HiBars4 />
            </span>
          </button>
        </div>
        {/* links */}
        <div
          className={`${
            isOpen ? "flex" : "hidden"
          }  w-full items-center justify-between md:order-1 md:flex md:w-auto`}
        >
          <ul className="bg-gray-50 w-full rtl:space-x-reverse mt-4 flex flex-col rounded-lg border border-gray-100 p-4 font-medium md:mt-0 md:flex-row md:space-x-8 md:border-0 md:bg-white md:p-0">
            <li className="py-3 md:py-0">
              <NavLink
                to="/products"
                className={`${(isActive) => (isActive ? "active" : "")}`}
              >
                Products
              </NavLink>
            </li>

            <li className="py-3 md:py-0">
              <NavLink
                to="/categories"
                className={`${(isActive) => (isActive ? "active" : "")}`}
              >
                Categories
              </NavLink>
            </li>
            {token && (
              <>
                <li className="py-3 md:py-0">
                  <NavLink
                    to="/wishlist"
                    className={`${(isActive) => (isActive ? "active" : "")}`}
                  >
                    Wishlist
                  </NavLink>
                </li>
                <li className="relative  py-3 md:py-0">
                  <NavLink
                    to="/cart"
                    className={`${(isActive) => (isActive ? "active" : "")}
                `}
                  >
                    Cart
                    <div className="absolute top-0 left-8 inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 text-xs font-bold text-white md:-end-3 md:-top-2">
                      {numOfItems}
                    </div>
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

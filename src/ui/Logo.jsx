import React from "react";
import { useNavigate } from "react-router";
import { FaOpencart } from "react-icons/fa6";
export default function Logo() {
  const navigate = useNavigate();
  function handleNavigate() {
    navigate("/");
  }
  return (
    <div
      className="flex cursor-pointer items-center justify-center"
      onClick={handleNavigate}
    >
      <h1 className="text-lg md:text-xl font-bold uppercase tracking-tight">
        <span className=" text-[var(--main-color)]">Fresh</span>Cart
      </h1>
    </div>
  );
}

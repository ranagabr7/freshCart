import React from "react";
import { HiOutlineHeart } from "react-icons/hi2";
export default function WishListButton() {
  return (
    <button className="absolute top-1 right-1">
      <span>
        <HiOutlineHeart className={`cursor-pointer text-2xl font-bold `} />
      </span>
    </button>
  );
}

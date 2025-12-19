import React, { useEffect } from "react";
import Categories from "../features/categories/Categories";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategories } from "../features/categories/categoriesSlice";
import Spinner from "../ui/Spinner";

export default function CatigoriesPage() {
  const dispatch = useDispatch();
  const { categories, status, error } = useSelector(
    (state) => state.categories
  );
  // console.log(categories);
  useEffect(
    function () {
      dispatch(getAllCategories());
    },
    [dispatch]
  );
  if (status === "loading") {
    return <Spinner />;
  }
  return (
    <div className="mx-auto mt-20 w-full px-9">
      <Categories categories={categories} />
    </div>
  );
}

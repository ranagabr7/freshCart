import React, { useEffect } from "react";
import ProductGrid from "./ProductGrid";
import Sortby from "../../ui/Sortby";
import Search from "../../ui/Search";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "./ProductsSlice";
import Spinner from "../../ui/Spinner";

export default function Products() {
  const { products, status, error } = useSelector((state) => state.products);
  const { data } = products;

  const dispatch = useDispatch();
  useEffect(
    function () {
      dispatch(getAllProducts());
    },
    [dispatch]
  );
  if (status === "loading") {
    return <Spinner />;
  }
  return (
    <div>
      <div className="flex flex-col md:flex-row items-center px-5 md:justify-between">
        <Sortby />
        <Search />
      </div>
      <ProductGrid data={data} />
    </div>
  );
}

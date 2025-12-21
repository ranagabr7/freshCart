import React, { useEffect } from "react";
import ProductGrid from "./ProductGrid";
import Sortby from "../../ui/Sortby";
import Search from "../../ui/Search";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "./ProductsSlice";
import Spinner from "../../ui/Spinner";
import { addToCart } from "../cart/cartSlice";
import toast from "react-hot-toast";

export default function Products() {
  const { products, status } = useSelector((state) => state.products);
  const { data } = products;
  const dispatch = useDispatch();
  async function handleAddProduct(id) {
    const { payload: data } = await dispatch(addToCart(id));

    if (data) {
      toast.success(data.message);
    } else {
      toast.error("Faild add to cart");
    }
  }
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
      <div className="flex flex-col md:flex-row items-center px-5 md:justify-evenly">
        {/* <Sortby />
        <Search /> */}
      </div>
      <ProductGrid data={data} handleAddProduct={handleAddProduct} />
    </div>
  );
}

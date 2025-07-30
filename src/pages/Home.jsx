import { useDispatch, useSelector } from "react-redux";
import { productSelector, setProducts } from "../redux/slices/productSlice";
import { useEffect } from "react";

import mockProducts from "../utils/mockProducts.json"
import { ProductCard } from "../components/Home/ProductCard";

export const Home = () => {
  const dispatch = useDispatch()
  const products = useSelector(productSelector)

  useEffect(() => {
    dispatch(setProducts(mockProducts))
  }, [])

  return <div className="max-w-4xl mx-auto p-6">
    <h2 className="text-2xl font-bold mb-4">Product List</h2>
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-4">
      {products?.map((product) => {
        return <ProductCard key={product.id} product={product} />
      })}
    </div>
  </div>;
};

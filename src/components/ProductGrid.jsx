import React from "react";
import ProductCard from "./ProductCard";
import { products } from "../data";

const ProductGrid = () => {
  const displayProducts = [...products, ...products.slice(0, 4)];

  return (
    <section className="max-w-[1050px] mx-auto py-20 px-6 lg:px-0">
      <div className="flex flex-wrap justify-center lg:justify-between gap-y-20">
        {displayProducts.map((item, index) => (
          <div key={index} className="w-full sm:w-auto">
            <ProductCard {...item} />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-24">
        <div className="flex border rounded-md overflow-hidden font-bold shadow-sm">
          <button className="px-6 py-6 border-r bg-[#F3F3F3] text-[#BDBDBD]">
            First
          </button>
          <button className="px-5 py-6 border-r bg-white text-[#23A6F0]">
            1
          </button>
          <button className="px-5 py-6 border-r bg-[#23A6F0] text-white">
            2
          </button>
          <button className="px-5 py-6 border-r bg-white text-[#23A6F0]">
            3
          </button>
          <button className="px-6 py-6 bg-white text-[#23A6F0]">Next</button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;

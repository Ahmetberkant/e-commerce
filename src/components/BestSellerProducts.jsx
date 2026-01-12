import React from "react";
import ProductCard from "./ProductCard";
import { products } from "../data";

const BestSellerProducts = () => {
  return (
    <section className="bg-[#FAFAFA] py-12 md:py-20">
      <div className="max-w-[1050px] mx-auto px-6 lg:px-0">
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-[#252B42] uppercase tracking-wide">
            Bestseller Products
          </h3>
          <hr className="border-[#ECECEC] mt-6" />
        </div>

        <div className="flex flex-wrap justify-center lg:justify-between gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="w-full sm:w-auto">
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellerProducts;

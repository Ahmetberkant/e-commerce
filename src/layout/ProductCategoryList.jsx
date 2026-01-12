import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { products as localData } from "../data";

const ProductCategoryList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = () => {
      setLoading(true);

      setTimeout(() => {
        setProducts(localData);
        setLoading(false);
      }, 1000);
    };
    loadData();
  }, []);

  const SkeletonCard = () => (
    <div className="flex flex-col items-center gap-6 py-6 w-full sm:w-[45%] lg:w-[239px] animate-pulse">
      <div className="w-[239px] h-[427px] bg-gray-200 rounded-md"></div>
      <div className="flex flex-col items-center gap-3 w-full">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  );

  return (
    <section className="flex flex-col items-center py-20 w-full max-w-[1050px] mx-auto px-10 lg:px-0">
      <div className="flex flex-col items-center text-center gap-2 mb-10">
        <h4 className="text-[#737373] text-xl font-medium">
          Featured Products
        </h4>
        <h3 className="text-[#252B42] text-2xl font-bold uppercase tracking-wide">
          Bestseller Products
        </h3>
        <p className="text-[#737373] text-sm">
          Problems trying to resolve the conflict between
        </p>
      </div>

      <div className="flex flex-wrap justify-center lg:justify-start gap-y-10 lg:gap-x-[31px] w-full">
        {loading ? (
          <>
            {[...Array(8)].map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </>
        ) : (
          products.map((product) => (
            <div key={product.id} className="w-full sm:w-[45%] lg:w-[239px]">
              <ProductCard
                id={product.id}
                image={product.image}
                title={product.title}
                department={product.department}
                oldPrice={product.oldPrice}
                newPrice={product.newPrice}
              />
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default ProductCategoryList;

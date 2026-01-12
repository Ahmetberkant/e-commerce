import React from "react";

import { shopCategories } from "../data";

const ShopCategories = () => {
  return (
    <div className="bg-[#FAFAFA] pb-12 px-6 lg:px-48">
      <div className="flex flex-wrap lg:flex-nowrap justify-center gap-4">
        {shopCategories.map((cat) => (
          <div
            key={cat.id}
            className="relative w-full sm:w-[200px] h-[223px] flex-shrink-0 cursor-pointer group overflow-hidden"
          >
            <img
              src={cat.img}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              alt={cat.title}
            />

            <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white">
              <h5 className="font-bold text-base">{cat.title}</h5>
              <p className="text-sm font-normal">{cat.items}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopCategories;

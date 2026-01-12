import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ id, image, title, department, oldPrice, newPrice }) => {
  return (
    <Link
      to={`/shop/${id}`}
      className="flex flex-col items-center w-full bg-white transition-transform hover:scale-[1.02] cursor-pointer"
    >
      <div className="w-[239px] h-[427px] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="flex flex-col items-center gap-3 pt-6 pb-9 px-6 text-center">
        <h5 className="font-bold text-[#252B42] text-base">{title}</h5>
        <p className="text-[#737373] text-sm font-bold">{department}</p>

        <div className="flex gap-2 font-bold">
          <span className="text-[#BDBDBD] line-through">{oldPrice}</span>
          <span className="text-[#23856D]">{newPrice}</span>
        </div>

        <div className="flex gap-1.5 mt-1">
          <div className="w-4 h-4 rounded-full bg-[#23A6F0]"></div>
          <div className="w-4 h-4 rounded-full bg-[#23856D]"></div>
          <div className="w-4 h-4 rounded-full bg-[#E77C40]"></div>
          <div className="w-4 h-4 rounded-full bg-[#252B42]"></div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const ShopHeader = () => {
  return (
    <div className="bg-[#FAFAFA] py-6 w-full">
      <div className="max-w-[1050px] mx-auto px-6 lg:px-0 flex items-center gap-[15px]">
        <Link
          to="/"
          className="text-[#252B42] font-bold text-sm hover:text-[#23A6F0] transition-colors"
        >
          Home
        </Link>

        <ChevronRight size={16} className="text-[#BDBDBD]" />

        <span className="text-[#BDBDBD] font-bold text-sm">Shop</span>
      </div>
    </div>
  );
};

export default ShopHeader;

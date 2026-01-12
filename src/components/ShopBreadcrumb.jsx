import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const ShopBreadcrumb = () => {
  return (
    <div className="bg-[#FAFAFA] w-full">
      <div className="max-w-[1050px] mx-auto flex flex-col sm:flex-row justify-between items-center py-10 px-6 lg:px-0 gap-8">
        <h3 className="text-2xl font-bold text-[#252B42]">Shop</h3>
        <div className="flex items-center gap-4 text-sm font-bold">
          <Link to="/" className="text-[#252B42]">
            Home
          </Link>
          <ChevronRight size={16} className="text-[#BDBDBD]" />
          <span className="text-[#BDBDBD]">Shop</span>
        </div>
      </div>
    </div>
  );
};

export default ShopBreadcrumb;

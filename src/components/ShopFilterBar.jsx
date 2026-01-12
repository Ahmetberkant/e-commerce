import React from "react";
import { LayoutGrid, List } from "lucide-react";

const ShopFilterBar = () => {
  return (
    <div className="w-full bg-white border-b border-[#ECECEC] py-6 px-6 lg:px-0">
      <div className="max-w-[1050px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-10">
        <span className="text-sm font-bold text-[#737373]">
          Showing all 12 results
        </span>

        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-[#737373]">Views:</span>
          <button className="p-4 border border-[#ECECEC] rounded-md hover:bg-gray-100 transition-colors">
            <LayoutGrid size={16} className="text-[#252B42]" />
          </button>
          <button className="p-4 border border-[#ECECEC] rounded-md hover:bg-gray-100 transition-colors">
            <List size={16} className="text-[#252B42]" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <select className="bg-[#F9F9F9] border border-[#DDDDDD] text-[#737373] text-sm px-4 py-3 rounded-md outline-none cursor-pointer">
            <option>Popularity</option>
            <option>Newest</option>
            <option>Price: Low to High</option>
          </select>
          <button className="bg-[#23A6F0] text-white px-8 py-3 rounded-md font-bold text-sm hover:bg-[#198de1] transition-shadow">
            Filter
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShopFilterBar;

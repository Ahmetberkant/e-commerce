import React from "react";
import { MoveRight, ChevronRight } from "lucide-react";

const TeamHeader = () => {
  return (
    <div className="w-full bg-white flex flex-col">
      {/* 1. Üst Navigasyon Barı */}
      <nav className="max-w-[1050px] mx-auto w-full py-6 px-6 lg:px-0 flex justify-between items-center">
        {/* Logo */}
        <h3 className="text-2xl font-bold text-[#252B42]">Bandage</h3>

        {/* Masaüstü Menü Linkleri */}
        <ul className="hidden md:flex gap-5 text-sm font-bold text-[#737373]">
          <li className="hover:text-[#252B42] cursor-pointer transition-colors">
            Home
          </li>
          <li className="hover:text-[#252B42] cursor-pointer transition-colors">
            Product
          </li>
          <li className="hover:text-[#252B42] cursor-pointer transition-colors">
            Pricing
          </li>
          <li className="hover:text-[#252B42] cursor-pointer transition-colors">
            Contact
          </li>
        </ul>

        {/* Aksiyon Butonları */}
        <div className="flex items-center gap-8">
          <button className="text-[#23A6F0] font-bold text-sm hover:text-[#1b88c7] transition-colors">
            Login
          </button>
          <button className="bg-[#23A6F0] text-white px-6 py-4 rounded-md text-sm font-bold flex items-center gap-4 hover:bg-[#1b88c7] transition-all">
            Become a member <MoveRight size={18} />
          </button>
        </div>
      </nav>

      {/* 2. Hero İçerik Alanı */}
      <div className="py-20 md:py-32 flex flex-col items-center text-center px-6">
        <h5 className="text-[#737373] font-bold text-base uppercase tracking-widest mb-4">
          WHAT WE DO
        </h5>
        <h1 className="text-[#252B42] font-bold text-5xl md:text-7xl leading-tight mb-6">
          Innovation tailored for you
        </h1>

        {/* Breadcrumb (Yol Navigasyonu) */}
        <div className="flex items-center gap-3 font-bold text-sm">
          <span className="text-[#252B42] cursor-pointer hover:underline">
            Home
          </span>
          <ChevronRight size={16} className="text-[#BDBDBD]" />
          <span className="text-[#737373]">Team</span>
        </div>
      </div>
    </div>
  );
};

export default TeamHeader;

import React from "react";
import { useLocation } from "react-router-dom";
import {
  Phone,
  Mail,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
} from "lucide-react";

const TopHeader = () => {
  const location = useLocation();

  const isShopPage = location.pathname === "/shop";

  return (
    <div
      className={`text-white px-6 py-3 hidden lg:flex justify-between items-center text-sm font-bold transition-colors duration-300 ${
        isShopPage ? "bg-[#23856D]" : "bg-[#252B42]"
      }`}
    >
      <div className="flex gap-6">
        <div className="flex items-center gap-2">
          <Phone size={16} /> (225) 555-0118
        </div>
        <div className="flex items-center gap-2">
          <Mail size={16} /> michelle.rivera@example.com
        </div>
      </div>

      <div>Follow Us and get a chance to win 80% off</div>

      <div className="flex items-center gap-4">
        <span>Follow Us :</span>
        <div className="flex gap-3">
          <Instagram size={18} className="cursor-pointer hover:opacity-80" />
          <Youtube size={18} className="cursor-pointer hover:opacity-80" />
          <Facebook size={18} className="cursor-pointer hover:opacity-80" />
          <Twitter size={18} className="cursor-pointer hover:opacity-80" />
        </div>
      </div>
    </div>
  );
};

export default TopHeader;

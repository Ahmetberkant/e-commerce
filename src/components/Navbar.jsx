import React from "react";
import { Link } from "react-router-dom";
import { User, Search, ShoppingCart, Heart, ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-white">
      <Link to="/">
        <h3 className="text-2xl font-bold text-[#252B42]">Bandage</h3>
      </Link>

      <ul className="hidden md:flex gap-4 text-[#737373] font-bold">
        <li>
          <Link to="/" className="hover:text-[#23A6F0] transition-colors">
            Home
          </Link>
        </li>
        <li className="flex items-center gap-1 cursor-pointer group relative">
          <Link
            to="/shop"
            className="hover:text-[#23A6F0] transition-colors flex items-center gap-1"
          >
            Shop <ChevronDown size={16} />
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-[#23A6F0] transition-colors">
            About
          </Link>
        </li>
        <li>
          <Link to="/blog" className="hover:text-[#23A6F0] transition-colors">
            Blog
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className="hover:text-[#23A6F0] transition-colors"
          >
            Contact
          </Link>
        </li>
        <li>
          <Link to="/pages" className="hover:text-[#23A6F0] transition-colors">
            Pages
          </Link>
        </li>
      </ul>

      <div className="flex items-center gap-6 text-[#23A6F0] font-bold">
        <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
          <User size={20} /> Login / Register
        </div>
        <Search size={20} className="cursor-pointer hover:opacity-80" />
        <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
          <ShoppingCart size={20} /> 1
        </div>
        <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
          <Heart size={20} /> 1
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

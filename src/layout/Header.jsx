import React from "react";
import { useLocation } from "react-router-dom";
import TopHeader from "../components/TopHeader";
import Navbar from "../components/Navbar";

const Header = () => {
  const location = useLocation();

  if (location.pathname === "/contact") {
    return null;
  }

  return (
    <>
      <TopHeader />
      <Navbar />
    </>
  );
};

export default Header;

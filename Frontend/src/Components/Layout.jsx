import React from "react";
import Navbar from "./Navbar"; // ✅ Adjust path if needed
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default Layout;

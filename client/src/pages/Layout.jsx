import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar"; // Your Navbar component

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />  {/* Always visible on /app routes */}
      <Outlet />  {/* Dashboard or nested routes */}
    </div>
  );
};

export default Layout;

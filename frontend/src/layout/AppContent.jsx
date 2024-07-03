import React from "react";
import NavbarContent from "./Header/HeaderContent/NavbarContent";
import { Outlet } from "react-router-dom";
import FooterLayout from "./Footer/FooterLayout";

const AppContent = () => {
  return (
    <div className="main-content">
      <NavbarContent />
      <Outlet />
      <FooterLayout />
    </div>
  );
};

export default AppContent;

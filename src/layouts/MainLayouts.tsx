import React from "react";
import Header from "./Header";
import { Outlet } from "react-router";
import Footer from "./Footer";

function MainLayouts() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}

export default MainLayouts;

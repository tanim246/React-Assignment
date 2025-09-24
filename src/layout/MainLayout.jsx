import React from "react";
import Navber from "../components/Navber";
import { Outlet } from "react-router";
import Home from "../components/Home";

const MainLayout = () => {
  return (
    <div>
      <Navber />
      {/* <Home/> */}
      <Outlet />
    </div>
  );
};

export default MainLayout;

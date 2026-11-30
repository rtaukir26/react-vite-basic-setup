import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Sidebar from "../components/Sidebar/Sidebar";

const CommonOutlet = () => {
  return (
    <div className="app">
      <Header />
      <div className="app-wrapper" style={{ display: "flex" }}>
        <Sidebar />
        <div className="app-content" style={{ width: "100%" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default CommonOutlet;

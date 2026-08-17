import React from "react";
import Navbar from "../components/Navbar";
import SideBar from "./SideBar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="min-h-screen bg-[#0d172b]">
      {/* Fixed navbar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Fixed sidebar */}
      <aside className="fixed top-14 left-0 w-64 h-[calc(100vh-4rem)] border-r border-slate-700 bg-[#081226]">
        <SideBar />
      </aside>

      {/* Main content */}
      <main className="ml-64 pt-20 px-8 pb-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
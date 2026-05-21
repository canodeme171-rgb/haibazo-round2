import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
 
const titles = {
  "/authors": "Authors > List",
  "/authors/create": "Authors > Create",
  "/books": "Books > List",
  "/books/create": "Books > Create",
  "/reviews": "Reviews > List",
  "/reviews/create": "Reviews > Create",
};
 
export default function Layout() {
  const location = useLocation();
 
  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">HB</div>
        <div className="brand-copy">
          <strong>HAIBAZO BOOK REVIEW</strong>
          <span>Authors, books, and reviews workspace</span>
        </div>
      </header>
      <section className="workspace">
        <Sidebar />
        <section className="content">
          <div className="breadcrumb">{titles[location.pathname]}</div>
          <div className="page-body">
            <Outlet />
          </div>
        </section>
      </section>
    </main>
  );
}

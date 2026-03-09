import React from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function AdminLayout(){
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const location = useLocation();
  const logout = ()=>{ localStorage.removeItem("token"); localStorage.removeItem("user"); navigate("/"); };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="brand">Hostelease Admin</h2>
        <nav>
          <Link className={location.pathname === "/admin" ? "active" : ""} to="/admin">Home</Link>
          <Link className={location.pathname.startsWith("/admin/menu") ? "active" : ""} to="/admin/menu">Meal Menu</Link>
          <Link className={location.pathname.startsWith("/admin/rooms") ? "active" : ""} to="/admin/rooms">Rooms</Link>
          <Link className={location.pathname.startsWith("/admin/queries") ? "active" : ""} to="/admin/queries">Queries</Link>
          <Link className={location.pathname.startsWith("/admin/laundry") ? "active" : ""} to="/admin/laundry">Laundry</Link>
          <Link className={location.pathname.startsWith("/admin/studentlist") ? "active" : ""} to="/admin/studentlist">Student List</Link>
          <Link className={location.pathname.startsWith("/admin/addstudent") ? "active" : ""} to="/admin/addstudent">Add Student</Link>
        </nav>
      </aside>

      <div className="main">
        <Navbar user={user} onLogout={logout} />
        <main style={{ paddingTop: 12 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

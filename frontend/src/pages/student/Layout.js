import React from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function StudentLayout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token"); localStorage.removeItem("user"); navigate("/");
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="brand">Hostelease Student</h2>
        <nav>
          <Link className={location.pathname === "/student" ? "active" : ""} to="/student">Home</Link>
          <Link className={location.pathname.startsWith("/student/menu") ? "active" : ""} to="/student/menu">Meal Menu</Link>
          <Link className={location.pathname.startsWith("/student/rooms") ? "active" : ""} to="/student/rooms">Room Availability</Link>
          <Link className={location.pathname.startsWith("/student/queries") ? "active" : ""} to="/student/queries">My Queries</Link>
          <Link className={location.pathname.startsWith("/student/laundry") ? "active" : ""} to="/student/laundry">Laundry</Link>
        </nav>
        
      </aside>

      <div className="main">
        <Navbar user={user} onLogout={handleLogout} />
        <main style={{ paddingTop: 12 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

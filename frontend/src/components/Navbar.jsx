import React from "react";

export default function Navbar({ user, onLogout }) {
  return (
    <div className="topbar">
      <div style={{ fontWeight: 700, color: "#1976d2", fontSize: 20 }}>Hostel Portal</div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div>{user?.name} {user?.regNo && <span style={{ color: '#222', fontSize: 16, marginLeft: 4 }}>({user.regNo})</span>}</div>
        <button className="btn" style={{ background: "#e63946" }} onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}

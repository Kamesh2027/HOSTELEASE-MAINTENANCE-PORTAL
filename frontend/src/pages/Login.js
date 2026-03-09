// src/pages/Login.js
import React, { useState } from "react";
import Modal from "../components/Modal";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      if (res.data.user.role === "student" && res.data.user.regNo) {
        localStorage.setItem("regNo", res.data.user.regNo);
        if (res.data.user.name) localStorage.setItem("name", res.data.user.name);
        if (res.data.user.mobile) localStorage.setItem("mobile", res.data.user.mobile);
      }
      if (res.data.user.role === "admin") navigate("/admin");
      else navigate("/student");
    } catch (err) {
      console.error("Login error:", err);
      let msg = err.response?.data?.msg || "Login failed";
      if (msg === "Invalid credentials") {
        msg =
          "Invalid credentials. Please check your email and password.\n\n" +
          "Admin: admin@hostelease.com / admin123\n" +
          "Student: student1@hostelease.com / student123";
      }
      setModal({ open: true, message: msg });
      const [modal, setModal] = useState({ open: false, message: '' });
      // ...existing code...
      <Modal
        open={modal.open}
        title="Notification"
        message={modal.message}
        confirmText="OK"
        onConfirm={() => setModal({ open: false, message: '' })}
      />
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f6fc",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: 440,
          borderRadius: 12,
          background: "#fff",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        }}
      >
        <div style={{ padding: "40px 36px 32px", textAlign: "center" }}>
          <h2
            style={{
              margin: 0,
              color: "#2c9ea3d7",
              fontWeight: 500,
              fontSize: 28,
              marginBottom: 6,
            }}
          >
            Hostel Portal
          </h2>
          <p style={{ margin: 0, color: "#666", marginBottom: 20 }}>
            Hi, Welcome Back!
          </p>

          {/* Normal login form */}
          <form onSubmit={submit}>
            <div style={{ textAlign: "left", marginBottom: 14 }}>
              <label
                style={{ display: "block", marginBottom: 8, color: "#333" }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: 8,
                  border: "1px solid #e6e6e6",
                  fontSize: 14,
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ textAlign: "left", marginBottom: 18 }}>
              <label
                style={{ display: "block", marginBottom: 8, color: "#333" }}
              >
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: 8,
                  border: "1px solid #e6e6e6",
                  fontSize: 14,
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: 18 }}>
              <button
                type="submit"
                style={{
                  display: "block",
                  width: "100%",
                  padding: "14px",
                  border: "none",
                  borderRadius: 8,
                  background: "#2c9ea3d7",
                  color: "#fff",
                  fontWeight: "700",
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

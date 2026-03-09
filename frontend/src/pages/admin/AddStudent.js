import React, { useState } from "react";
import API from "../../api";

export default function AddStudent() {
  const [form, setForm] = useState({ name: "", regNo: "", email: "" });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await API.post("/admin/users", { ...form, role: "student" });
      setMsg("Student added successfully!");
      setForm({ name: "", regNo: "", email: "" });
    } catch (err) {
      // Show error message for duplicate regNo/email
      setMsg(err.response?.data?.msg || "Failed to add student");
    }
  };

  return (
    <div>
      <h2>Add Student</h2>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <input
              placeholder="Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="row">
            <input
              placeholder="Reg No"
              value={form.regNo}
              onChange={e => setForm({ ...form, regNo: e.target.value })}
              required
            />
          </div>
          <div className="row">
            <input
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <button className="btn" type="submit">Add Student</button>
        </form>
        {msg && <div style={{ marginTop: 12, color: msg.includes('success') ? 'green' : 'red' }}>{msg}</div>}
      </div>
    </div>
  );
}

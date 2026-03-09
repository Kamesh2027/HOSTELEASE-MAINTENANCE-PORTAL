import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

/* Student */
import StudentLayout from "./pages/student/Layout";
import StudentDashboard from "./pages/student/Dashboard";
import StudentMenu from "./pages/student/Menu";
import StudentQueries from "./pages/student/Queries";
import StudentLaundry from "./pages/student/Laundry";
import StudentRooms from "./pages/student/Rooms";

/* Admin */
import AdminLayout from "./pages/admin/Layout";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminMenu from "./pages/admin/Menu";
import AdminQueries from "./pages/admin/Queries";
import AdminLaundry from "./pages/admin/Laundry";
import AdminRooms from "./pages/admin/Rooms";

import AdminStudents from "./pages/admin/Students";
import AddStudent from "./pages/admin/AddStudent";

import ProtectedRoute from "./routes/ProtectedRoute";

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/student" element={<ProtectedRoute role="student"><StudentLayout /></ProtectedRoute>}>
          <Route index element={<StudentDashboard />} />
          <Route path="menu" element={<StudentMenu />} />
          <Route path="queries" element={<StudentQueries />} />
          <Route path="laundry" element={<StudentLaundry />} />
          <Route path="rooms" element={<StudentRooms />} />
        </Route>

        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="menu" element={<AdminMenu />} />
          <Route path="queries" element={<AdminQueries />} />
          <Route path="laundry" element={<AdminLaundry />} />
          <Route path="rooms" element={<AdminRooms />} />
          <Route path="studentlist" element={<AdminStudents />} />
          <Route path="addstudent" element={<AddStudent />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

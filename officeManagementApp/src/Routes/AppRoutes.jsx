import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Authentication
import Login from "../Pages/Authentication/LoginPage";
import Signup from "../Pages/Authentication/SignupPage";

// Admin Pages
import AdminDashboard from "../Pages/Admin/AdminDashboard";
import Employees from "../Pages/Admin/Employees";
import Tasks from "../Pages/Admin/Tasks";
import Attendance from "../Pages/Admin/Attendance";
import Leaves from "../Pages/Admin/Leaves";
import AdminProfile from "../Pages/Admin/AdminProfile";

// Employee Pages
import EmployeeDashboard from "../Pages/Employee/EmployeeDashboard";
import MyTasks from "../Pages/Employee/MyTasks";
import MyAttendance from "../Pages/Employee/MyAttendance";
import MyLeaves from "../Pages/Employee/MyLeaves";
import EmployeeProfile from "../Pages/Employee/EmployeeProfile";

// Protected Route
import ProtectedRoute from "../components/common/ProtectedRoute";

// Role Route
import RoleRoute from "../components/common/RoleRoute";
import { SiD } from "react-icons/si";

export default function AppRoutes() {

  let userRole =
    localStorage.getItem("role")?.toUpperCase() || "GUEST";
  return (
    <Routes>

      {/* ================= PUBLIC ROUTES ================= */}

      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      {/* ================= ADMIN ROUTES ================= */}
      <Route
        path="/admin/admin-dashboard"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <AdminDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/employees-list"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <Employees />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/tasks"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <Tasks />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/attendance"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <Attendance />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/leaves"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <Leaves />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/profile"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <AdminProfile />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      {/* ================= EMPLOYEE ROUTES ================= */}

      <Route
        path="/employee/employee-dashboard"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <EmployeeDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/employee/employee-profile"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <EmployeeProfile />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/employee/mytasks"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <MyTasks />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/employee/myattendance"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <MyAttendance />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/employee/myleaves"
        element={
          <ProtectedRoute>
            <RoleRoute role={userRole}>
              <MyLeaves />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      {/* ================= 404 ================= */}

      <Route
        path="*"
        element={
          <div className="text-center mt-5">
            <h2>404 - Page Not Found</h2>
          </div>
        }
      />

    </Routes>
  );
}
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { logout } from "../../Redux/authSlice";

import {
  HiOutlineBell,
  HiOutlineUserCircle,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const role =
    localStorage.getItem("role") || "USER";

  const handleLogout = () => {
    dispatch(logout());

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    navigate("/");
  };

  const handleProfile = () => {
    if (role.toUpperCase() === "ADMIN") {
      navigate("/admin/profile");
    } else {
      navigate("/employee/profile");
    }
  };

  const handleNotification = () => {
    alert("Notifications Coming Soon...");
  };

  const pageTitles = {
    "/admin/admin-dashboard": "Admin Dashboard",
    "/admin/profile": "Admin Profile",
    "/admin/employees-list": "Employee Management",
    "/admin/tasks": "Task Management",
    "/admin/attendance": "Attendance Management",
    "/admin/leaves": "Leave Management",

    "/employee/employee-dashboard": "Employee Dashboard",
    "/employee/profile": "My Profile",
    "/employee/mytasks": "My Tasks",
    "/employee/myattendance": "My Attendance",
    "/employee/myleaves": "My Leaves",
  };

  const title =
    pageTitles[location.pathname] ||
    "Office Management System";

  return (
    <header className="navbar">
      <div className="navbar-title">
        <h3>{title}</h3>
      </div>

      <div className="navbar-right">
        <button
          className="icon-btn notification-btn"
          title="Notifications"
          onClick={handleNotification}
        >
          <HiOutlineBell />
        </button>

        <button
          className="icon-btn profile-btn"
          title="Profile"
          onClick={handleProfile}
        >
          <HiOutlineUserCircle />
        </button>

        <button
          className="icon-btn logout-icon"
          title="Logout"
          onClick={handleLogout}
        >
          <HiOutlineArrowRightOnRectangle />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
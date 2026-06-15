import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
  FaUserShield,
  FaUserCircle,
  FaUsers,
  FaTasks,
  FaCalendarCheck,
  FaClipboardList,
} from "react-icons/fa";


function Sidebar({ role }) {

  const location = useLocation();

  const adminMenus = [
    {
      name: "Admin Dashboard",
      path: "/admin/admin-dashboard",
      icon: <FaUserShield />,
    },
    {
      name: "Admin Profile",
      path: "/admin/profile",
      icon: <FaUserCircle />,
    },
    {
      name: "Create Employees",
      path: "/admin/employees-list",
      icon: <FaUsers />,
    },
    {
      name: "Create Tasks",
      path: "/admin/tasks",
      icon: <FaTasks />,
    },
    {
      name: "Attendance Records",
      path: "/admin/attendance",
      icon: <FaCalendarCheck />,
    },
    {
      name: "Approval Leaves",
      path: "/admin/leaves",
      icon: <FaClipboardList />,
    },
  ];

  const employeeMenus = [
    {
      name: "Employee Dashboard",
      path: "/employee/employee-dashboard",
      icon: <FaUserShield />,
    },
    {
      name: "My Profile",
      path: "/employee/profile",
      icon: <FaUserCircle />,
    },
    {
      name: "My Tasks",
      path: "/employee/mytasks",
      icon: <FaTasks />,
    },
    {
      name: "My Attendance",
      path: "/employee/myattendance",
      icon: <FaCalendarCheck />,
    },
    {
      name: "My Leaves",
      path: "/employee/myleaves",
      icon: <FaClipboardList />,
    },
  ];

  const menus =
    role === "ADMIN"
      ? adminMenus
      : employeeMenus;

  return (
    <aside className="sidebar">
      <div className="logo">
        OMS
      </div>
      <ul>
        {menus?.map((menu) => (
          <li
            key={menu.path}
            className={
              location.pathname === menu.path
                ? "active"
                : ""
            }
          >
            <Link to={menu.path}>
              {menu.icon}
              <span>{menu.name}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* User Profile Section */}
      <div className="sidebar-profile">
        <div className="sidebar-avatar">
          {role?.charAt(0)}
        </div>
        <div className="sidebar-user-info">
          <h4>
            {role === "ADMIN"
              ? "Administrator"
              : "Employee"}
          </h4>
          <p>
            Office Management System
          </p>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
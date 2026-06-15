// src/components/common/RoleRoute.jsx

import React from "react";
import { Navigate } from "react-router-dom";

const RoleRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");

  const userRole = localStorage
    .getItem("role")
    ?.toUpperCase();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role && userRole !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RoleRoute;
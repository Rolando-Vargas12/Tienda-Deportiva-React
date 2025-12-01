import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.tipo !== role) {
    alert("No tienes permisos para acceder a esta sección.");
    return <Navigate to="/" replace />;
  }

  return children;
}

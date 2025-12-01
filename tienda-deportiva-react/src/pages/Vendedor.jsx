import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Vendedor() {
  const { user } = useAuth();

  return (
    <div className="container my-4">
      <h2>Panel del Vendedor</h2>
      {user ? (
        <p>Bienvenido, {user.nombre}. Aquí podrás gestionar tus ventas y pedidos.</p>
      ) : (
        <p>No tienes acceso a esta sección.</p>
      )}
    </div>
  );
}

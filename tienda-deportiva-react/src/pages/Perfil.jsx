import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Perfil() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user)
    return (
      <div className="container text-center my-5">
        <h4>No hay usuario logeado.</h4>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/login")}
        >
          Ir a iniciar sesión
        </button>
      </div>
    );

  const handleLogout = () => {
    logout();
    alert("Sesión cerrada correctamente 👋");
    navigate("/");
  };

  return (
    <div className="container my-5 col-md-6">
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h2 className="card-title mb-4 text-center">👤 Perfil del Usuario</h2>

          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item">
              <strong>Nombre:</strong> {user.nombre}
            </li>
            <li className="list-group-item">
              <strong>Correo:</strong> {user.correo}
            </li>
            <li className="list-group-item">
              <strong>Tipo de usuario:</strong> {user.tipo}
            </li>
          </ul>

          <div className="d-flex justify-content-center">
            <button className="btn btn-danger" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

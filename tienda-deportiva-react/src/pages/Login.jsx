import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [pass, setPass] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login({ correo, pass }); // Esperamos la respuesta del backend
    if (result.ok) {
      alert("Inicio de sesión exitoso ✅");
      navigate("/");
    } else {
      alert(result.message || "Error al iniciar sesión");
    }
  };

  return (
    <div className="container col-md-5 my-5">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Correo</label>
          <input type="email" className="form-control" required
            value={correo} onChange={(e) => setCorreo(e.target.value)} />
        </div>
        <div className="mb-3">
          <label>Contraseña</label>
          <input type="password" className="form-control" required
            value={pass} onChange={(e) => setPass(e.target.value)} />
        </div>
        <button className="btn btn-primary" type="submit">Entrar</button>
      </form>
    </div>
  );
}
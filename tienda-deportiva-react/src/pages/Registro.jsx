import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Registro() {
  const [form, setForm] = useState({ nombre: "", correo: "", pass: "" });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(form); // Esperamos al backend
    if (result.ok) {
      alert("Registro exitoso ✅. Ahora puedes iniciar sesión.");
      navigate("/login");
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="container col-md-5 my-5">
      <h2>Registro de Usuario</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nombre</label>
          <input type="text" className="form-control" required
            value={form.nombre} onChange={(e) => setForm({...form, nombre: e.target.value})} />
        </div>
        <div className="mb-3">
          <label>Correo</label>
          <input type="email" className="form-control" required
            value={form.correo} onChange={(e) => setForm({...form, correo: e.target.value})} />
        </div>
        <div className="mb-3">
          <label>Contraseña</label>
          <input type="password" className="form-control" required
            value={form.pass} onChange={(e) => setForm({...form, pass: e.target.value})} />
        </div>
        <button className="btn btn-success" type="submit">Registrarse</button>
      </form>
    </div>
  );
}
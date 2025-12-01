import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Registro() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [pass, setPass] = useState("");
  const [tipo, setTipo] = useState("Cliente");
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  // Expresión regular de validación de correo
  const regexCorreo = /^[\w._%+-]+@(duocuc\.cl|profesor\.duocuc\.cl|gmail\.com)$/;

  // Validación en tiempo real
  useEffect(() => {
    const newErrors = {};

    if (!nombre.trim()) newErrors.nombre = "El nombre es obligatorio.";
    if (!correo.trim()) newErrors.correo = "El correo es obligatorio.";
    else if (!regexCorreo.test(correo))
      newErrors.correo =
        "Correo no válido. Debe ser duocuc.cl, profesor.duocuc.cl o gmail.com.";
    if (!pass) newErrors.pass = "La contraseña es obligatoria.";
    else if (pass.length < 4 || pass.length > 10)
      newErrors.pass = "Debe tener entre 4 y 10 caracteres.";

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  }, [nombre, correo, pass]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    register({ nombre, correo, pass, tipo });
    alert("Registro exitoso ✅");
    navigate("/login");
  };

  return (
    <div className="container col-md-5 my-5">
      <h2>Registro de Usuario</h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* Nombre */}
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            className={`form-control ${
              errors.nombre
                ? "is-invalid"
                : nombre.trim()
                ? "is-valid"
                : ""
            }`}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          {errors.nombre && (
            <div className="invalid-feedback">{errors.nombre}</div>
          )}
        </div>

        {/* Correo */}
        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input
            type="email"
            className={`form-control ${
              errors.correo
                ? "is-invalid"
                : correo.trim()
                ? "is-valid"
                : ""
            }`}
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          {errors.correo && (
            <div className="invalid-feedback">{errors.correo}</div>
          )}
        </div>

        {/* Contraseña */}
        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className={`form-control ${
              errors.pass
                ? "is-invalid"
                : pass.trim()
                ? "is-valid"
                : ""
            }`}
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          {errors.pass && (
            <div className="invalid-feedback">{errors.pass}</div>
          )}
        </div>

        {/* Tipo de usuario */}
        <div className="mb-3">
          <label className="form-label">Tipo de usuario</label>
          <select
            className="form-select"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option>Cliente</option>
            <option>Vendedor</option>
            <option>Administrador</option>
          </select>
        </div>

        {/* Botón */}
        <button
          className="btn btn-success"
          type="submit"
          disabled={!isFormValid}
        >
          Registrarse
        </button>
      </form>
    </div>
  );
}

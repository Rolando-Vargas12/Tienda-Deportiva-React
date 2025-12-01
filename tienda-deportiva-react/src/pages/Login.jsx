import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const regexCorreo = /^[\w._%+-]+@(duocuc\.cl|profesor\.duocuc\.cl|gmail\.com)$/;

  // Validación en tiempo real
  useEffect(() => {
    const newErrors = {};

    if (!correo.trim()) newErrors.correo = "El correo es obligatorio.";
    else if (!regexCorreo.test(correo))
      newErrors.correo =
        "Correo no válido. Debe ser duocuc.cl, profesor.duocuc.cl o gmail.com.";

    if (!pass.trim()) newErrors.pass = "La contraseña es obligatoria.";
    else if (pass.length < 4 || pass.length > 10)
      newErrors.pass = "Debe tener entre 4 y 10 caracteres.";

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  }, [correo, pass]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const result = login({ correo, pass });
    if (result.ok) {
      alert("Inicio de sesión exitoso ✅");
      navigate("/");
    } else {
      alert(result.message || "Usuario o contraseña incorrectos ❌");
    }
  };

  return (
    <div className="container col-md-5 my-5">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit} noValidate>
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

        {/* Botón */}
        <button
          className="btn btn-primary"
          type="submit"
          disabled={!isFormValid}
        >
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
}

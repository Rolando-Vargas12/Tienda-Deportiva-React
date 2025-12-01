import React, { createContext, useContext, useEffect, useState } from "react";
import { loginService, registerService } from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Al iniciar, verificamos si hay sesión guardada
    try {
      const raw = localStorage.getItem("usuarioLogeado");
      if (raw) setUser(JSON.parse(raw));
    } catch (err) {
      console.error("Error leyendo usuarioLogeado:", err);
    }
  }, []);

  const login = async ({ correo, pass }) => {
    try {
      // Llamada REAL al backend
      const userData = await loginService(correo, pass);
      
      const usuarioFront = {
        nombre: userData.name,
        correo: userData.email,
        tipo: userData.email.includes("profesor") ? "Administrador" : "Cliente",
        token: userData.id
      };

      localStorage.setItem("usuarioLogeado", JSON.stringify(usuarioFront));
      setUser(usuarioFront);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("usuarioLogeado");
    setUser(null);
  };

  const register = async (userObj) => {
    try {
      // Llamada REAL al backend
      await registerService(userObj);
      return { ok: true };
    } catch (error) {
      console.error(error);
      return { ok: false, message: "Error al registrarse. Intenta otro correo." };
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
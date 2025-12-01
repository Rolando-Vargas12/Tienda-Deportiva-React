import React, { createContext, useContext, useEffect, useState } from "react";
import { loginService, registerService } from "../services/authservice";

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
      // 1. Verificar credenciales en el Backend (Puerto 8080)
      const userData = await loginService(correo, pass);
      
      // 2. Asignar ROL automáticamente según el correo
      let rol = "Cliente"; // Por defecto

      if (userData.email.includes("admin") || userData.email.includes("profesor")) {
        rol = "Administrador";
      } else if (userData.email.includes("vendedor")) {
        rol = "Vendedor";
      }

      // 3. Guardar datos del usuario con su rol
      const usuarioFront = {
        nombre: userData.name,
        correo: userData.email,
        tipo: rol, 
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
      await registerService(userObj);
      return { ok: true };
    } catch (error) {
      console.error(error);
      return { ok: false, message: "Error al registrarse." };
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
import React, { createContext, useContext, useEffect, useState } from "react";
import { loginService, registerService } from "../services/authservice";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Al iniciar, verificamos si hay sesión guardada en el navegador
    try {
      const raw = localStorage.getItem("usuarioLogeado");
      if (raw) setUser(JSON.parse(raw));
    } catch (err) {
      console.error("Error leyendo usuarioLogeado:", err);
    }
  }, []);

  const login = async ({ correo, pass }) => {
    try {
      // 1. Llamada REAL al backend para verificar credenciales
      const userData = await loginService(correo, pass);
      
      // 2. Lógica para asignar ROL automáticamente según el correo
      let rol = "Cliente"; // Rol por defecto

      if (userData.email.includes("admin") || userData.email.includes("profesor")) {
        rol = "Administrador";
      } else if (userData.email.includes("vendedor")) {
        rol = "Vendedor";
      }

      // 3. Crear el objeto de usuario para el Frontend
      const usuarioFront = {
        nombre: userData.name,
        correo: userData.email,
        tipo: rol, // Aquí va el rol calculado (Admin, Vendedor o Cliente)
        token: userData.id
      };

      // 4. Guardar sesión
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
      // Llamada REAL al backend para crear el usuario en base de datos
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
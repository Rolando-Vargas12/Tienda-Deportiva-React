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
      // 1. Llamada REAL al backend para verificar credenciales
      const userData = await loginService(correo, pass);
      
      // 2. Lógica simplificada de ROLES
      // Solo Admin y Cliente (Vendedor desactivado)
      let rol = "Cliente"; 

      if (userData.email.includes("admin") || userData.email.includes("profesor")) {
        rol = "Administrador";
      } 
      
      // 3. Crear usuario con el rol calculado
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
      // Registro en backend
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
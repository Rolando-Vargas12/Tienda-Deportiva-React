import React, { createContext, useContext, useEffect, useState } from "react";

/*
 AuthContext
 - user: objeto { nombre, correo, pass, tipo }
 - login({ correo, pass }) -> { ok, user?, message? }
 - logout()
 - register(userObj)
*/
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Al iniciar, cargar sesión desde localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("usuarioLogeado");
      if (raw) setUser(JSON.parse(raw));
    } catch (err) {
      console.error("Error leyendo usuarioLogeado:", err);
    }
  }, []);

  // login: busca en localStorage 'usuarios'
  const login = ({ correo, pass }) => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const found = usuarios.find((u) => u.correo === correo && u.pass === pass);
    if (found) {
      localStorage.setItem("usuarioLogeado", JSON.stringify(found));
      setUser(found);
      return { ok: true, user: found };
    } else {
      return { ok: false, message: "Usuario o contraseña incorrectos" };
    }
  };

  // logout: borra la sesión
  const logout = () => {
    localStorage.removeItem("usuarioLogeado");
    setUser(null);
  };

  // register: agrega a 'usuarios' en localStorage (no encripta)
  const register = (userObj) => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios.push(userObj);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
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

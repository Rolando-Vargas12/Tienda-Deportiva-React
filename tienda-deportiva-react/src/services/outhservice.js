const API_URL = "http://localhost:8080/api/users";

export async function loginService(email, password) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new Error("Credenciales inválidas");
  return await response.json();
}

export async function registerService(userData) {
  const payload = {
    name: userData.nombre,
    email: userData.correo,
    password: userData.pass
  };
  
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error("Error en el registro");
  return await response.json();
}
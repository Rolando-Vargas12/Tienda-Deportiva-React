const API_URL = "http://localhost:8082/api/ventas";

export async function createVenta(ventaData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ventaData),
  });
  
  if (!response.ok) {
    // Intentamos leer el mensaje de error del servidor
    const errorText = await response.text();
    throw new Error(errorText || "Error al procesar el pago");
  }
  return await response.json();
}
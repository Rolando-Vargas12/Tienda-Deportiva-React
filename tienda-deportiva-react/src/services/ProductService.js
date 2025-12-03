const API_URL = "/api/productos"; 

export async function getProductos() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Error al cargar productos");
  const json = await response.json();
  // Tu API devuelve un objeto { data: [...], ... }
  return json.data || []; 
}

export async function createProducto(producto) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.mensaje || "Error al crear producto");
  }
  return await response.json();
}

export async function deleteProducto(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Error al eliminar producto");
  return await response.json();
}

export async function getProductoById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) throw new Error("Producto no encontrado");
  const json = await response.json();
  return json.data; 
}
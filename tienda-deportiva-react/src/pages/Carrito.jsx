import React from "react";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { createVenta } from "../services/saleService";

export default function Carrito() {
  const { cart, removeFromCart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handlePagar = async () => {
    if (cart.length === 0) return alert("El carrito está vacío");

    if (!user) {
      alert("Inicia sesión para pagar");
      navigate("/login");
      return;
    }

    if (!window.confirm(`¿Confirmar pago de $${total()}?`)) return;

    try {
      // ⚠️ CORRECCIÓN CLAVE: Asegurar que siempre vaya un nombre
      const clienteNombre = user.nombre || user.correo || "Cliente Anónimo";

      const ventaData = {
        cliente: clienteNombre, 
        total: parseFloat(total()) // Aseguramos que sea número
      };

      console.log("Enviando venta:", ventaData); // Para depurar en consola F12

      const respuesta = await createVenta(ventaData);
      
      alert(`✅ ¡Pago Exitoso!\nID Transacción: ${respuesta.id}`);
      clearCart();
      navigate("/pagos", { state: { desdeCarrito: true } });

    } catch (error) {
      console.error("Error detallado:", error);
      alert("❌ Error al pagar: " + error.message);
    }
  };

  if (cart.length === 0)
    return (
      <div className="container my-5 text-center">
        <h3>Tu carrito está vacío 🛒</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/productos")}>
          Ver Productos
        </button>
      </div>
    );

  return (
    <div className="container my-5">
      <h2>🛒 Tu Carrito</h2>
      <table className="table mt-4">
        <thead className="table-dark">
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((p, index) => (
            <tr key={index}>
              <td>{p.nombre}</td>
              <td>${p.precio}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(index)}>
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="d-flex justify-content-between align-items-center mt-4 p-3 bg-light rounded">
        <h3>Total: ${total()}</h3>
        <button className="btn btn-success btn-lg" onClick={handlePagar}>
          Pagar Ahora
        </button>
      </div>
    </div>
  );
}
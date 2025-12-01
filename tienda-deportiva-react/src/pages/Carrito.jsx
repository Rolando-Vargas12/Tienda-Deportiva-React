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
    if (cart.length === 0) return alert("Tu carrito está vacío.");
    
    if (!user) {
      alert("Debes iniciar sesión para finalizar la compra.");
      navigate("/login");
      return;
    }

    const confirmar = window.confirm(`¿Confirmar pago de $${total()}?`);
    if (!confirmar) return;

    try {
      // Datos para el Microservicio de Ventas (8082)
      const ventaData = {
        cliente: user.nombre, 
        total: total()
      };

      const respuesta = await createVenta(ventaData);
      
      alert(`✅ ¡Pago Exitoso!\nID de transacción: ${respuesta.id}\nFecha: ${respuesta.fecha}`);
      clearCart();
      navigate("/pagos", { state: { desdeCarrito: true } });

    } catch (error) {
      alert("❌ Error en el pago: " + error.message);
    }
  };

  if (cart.length === 0)
    return (
      <div className="container my-5 text-center">
        <h3>🛒 Tu carrito está vacío</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/productos")}>
          Ir a comprar
        </button>
      </div>
    );

  return (
    <div className="container my-5">
      <h2 className="mb-4">🛒 Carrito de Compras</h2>
      <div className="table-responsive">
        <table className="table align-middle">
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
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card p-3 mt-3 bg-light">
        <div className="d-flex justify-content-between align-items-center">
          <h3 className="mb-0">Total: ${total()}</h3>
          <div>
            <button className="btn btn-outline-secondary me-2" onClick={clearCart}>
              Vaciar
            </button>
            <button className="btn btn-success btn-lg" onClick={handlePagar}>
              Pagar Ahora 💳
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
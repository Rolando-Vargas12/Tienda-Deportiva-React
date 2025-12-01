import React from "react";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

export default function Carrito() {
  const { cart, removeFromCart, total, clearCart } = useCart();
  const navigate = useNavigate();

  const handlePagar = () => {
    if (cart.length === 0) {
      alert("Tu carrito está vacío. Agrega productos antes de pagar.");
      return;
    }

    // Confirmación de compra
    const confirmar = window.confirm(
      `¿Deseas realizar el pago de $${total()} por ${cart.length} producto(s)?`
    );

    if (confirmar) {
      alert("✅ Compra realizada con éxito. ¡Gracias por tu compra!");
      clearCart();
      navigate("/pagos", { state: { desdeCarrito: true } });

    }
  };

  if (cart.length === 0)
    return (
      <div className="container my-5 text-center">
        <h3>🛒 Tu carrito está vacío</h3>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/productos")}
        >
          Ver productos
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
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((p, index) => (
              <tr key={index}>
                <td>{p.nombre}</td>
                <td>${p.precio}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(index)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-4">
        <h4>Total: ${total()}</h4>
        <div>
          <button className="btn btn-secondary me-2" onClick={clearCart}>
            Vaciar carrito
          </button>
          <button className="btn btn-success" onClick={handlePagar}>
            Pagar 💳
          </button>
        </div>
      </div>
    </div>
  );
}

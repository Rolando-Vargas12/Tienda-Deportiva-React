import React from "react";
import { useParams } from "react-router-dom";
import { baseProductos } from "../data/productos";
import { useCart } from "../contexts/CartContext";

export default function ProductoDetalle() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const productosAdmin = JSON.parse(localStorage.getItem("productos")) || [];
  const listaFinal = productosAdmin.length > 0 ? productosAdmin : baseProductos;
  const producto = listaFinal.find((p) => p.id.toString() === id);

  if (!producto) return <p>Producto no encontrado.</p>;

  return (
    <div className="container my-4 text-center">
      <h2>{producto.nombre}</h2>
      <img src={producto.img} alt={producto.nombre} className="img-fluid my-3" width="300" />
      <p>Precio: ${producto.precio}</p>
      <button className="btn btn-primary" onClick={() => addToCart(producto)}>
        Añadir al carrito
      </button>
    </div>
  );
}

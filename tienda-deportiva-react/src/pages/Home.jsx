import React from "react";
import { baseProductos } from "../data/productos";
import { useCart } from "../contexts/CartContext";

export default function Home() {
  const { addToCart } = useCart();

  return (
    <div className="container">
      <header className="text-center my-4">
        <h1>🏆 Tienda Deportiva</h1>
        <p>Encuentra todo lo que necesitas para entrenar y competir</p>
      </header>

      <h2 className="text-center mb-4">Productos Destacados</h2>
      <div className="row">
        {baseProductos.map((p) => (
          <div className="col-md-4" key={p.id}>
            <div className="card h-100">
              <img src={p.img} className="card-img-top" alt={p.nombre} />
              <div className="card-body">
                <h5 className="card-title">{p.nombre}</h5>
                <p>${p.precio}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => addToCart(p)}
                >
                  Añadir al carrito
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

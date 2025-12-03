import React, { useEffect, useState } from "react";
import { useCart } from "../contexts/CartContext";
import { getProductos } from "../services/ProductService";
import { getImagenProducto } from "../utils/imageMapper"; 

export default function Home() {
  const { addToCart } = useCart();
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const cargarDestacados = async () => {
      try {
        const data = await getProductos();
        
        setProductos(data.slice(0, 3)); 
      } catch (error) {
        console.error("Error cargando home:", error);
      }
    };
    cargarDestacados();
  }, []);

  return (
    <div className="container">
      <header className="text-center my-4">
        <h1>🏆 Tienda Deportiva</h1>
        <p>Encuentra todo lo que necesitas para entrenar y competir</p>
      </header>

      <h2 className="text-center mb-4">Productos Destacados</h2>
      <div className="row">
        {productos.map((p) => (
          <div className="col-md-4" key={p.id}>
            <div className="card h-100 shadow-sm">
              <img 
                src={getImagenProducto(p.img)} 
                className="card-img-top" 
                alt={p.nombre} 
                style={{height: "250px", objectFit: "contain", padding: "15px"}}
              />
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
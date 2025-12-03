import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { getProductoById } from "../services/ProductService";
import { getImagenProducto } from "../utils/imageMapper"; 

export default function ProductoDetalle() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const data = await getProductoById(id);
        setProducto(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducto();
  }, [id]);

  if (loading) return <div className="text-center mt-5">Cargando...</div>;
  if (!producto) return <div className="text-center mt-5">Producto no encontrado.</div>;

  return (
    <div className="container my-4 text-center">
      <h2>{producto.nombre}</h2>
      <img 
        src={getImagenProducto(producto.img)} 
        alt={producto.nombre} 
        className="img-fluid my-3" 
        width="300" 
      />
      <p className="lead">{producto.descripcion}</p>
      <h3 className="text-primary">${producto.precio}</h3>
      <button className="btn btn-primary mt-3" onClick={() => addToCart(producto)}>
        Añadir al carrito
      </button>
    </div>
  );
}
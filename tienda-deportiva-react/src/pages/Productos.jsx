import React, { useState, useEffect } from 'react'
import { useCart } from '../contexts/CartContext'
import { getProductos } from '../services/productService?js'

export default function Productos() {
  const { addToCart } = useCart()
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    cargarProductos();
  }, [])

  const cargarProductos = async () => {
    try {
      const data = await getProductos();
      setProductos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  // Función auxiliar para decidir qué imagen mostrar
  const getImagen = (img) => {
    // Si no hay imagen, o es string vacío, usa el balón por defecto
    if (!img) return "/img/producto1.jpg";
    // Si viene una URL completa o una ruta local, úsala tal cual
    return img; 
  }

  if(loading) return <div className="container mt-5 text-center"><h3>Cargando...</h3></div>

  return (
    <div className="container">
      <h2 className="my-4 text-center">Nuestros Productos</h2>
      <div className="row">
        {productos.map(p => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card h-100 shadow-sm">
              <img 
                src={getImagen(p.img)} 
                className="card-img-top" 
                alt={p.nombre}
                // Si la imagen falla (ej. link roto), pone el balón por seguridad
                onError={(e) => { e.target.onerror = null; e.target.src = "/img/producto1.jpg"; }} 
                style={{height: "250px", objectFit: "contain", padding: "15px"}} 
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.nombre}</h5>
                <p className="card-text text-muted">{p.descripcion}</p>
                <div className="mt-auto">
                  <h4 className="fw-bold mb-3">${p.precio}</h4>
                  <button className="btn btn-primary w-100" onClick={() => addToCart(p)}>
                    Añadir al Carrito
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
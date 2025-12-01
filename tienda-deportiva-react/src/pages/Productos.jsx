import React, { useState, useEffect } from 'react'
import { useCart } from '../contexts/CartContext'
import { getProductos } from '../services/ProductService'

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
      alert("No se pudieron cargar los productos. Revisa que el microservicio 8081 esté activo.");
    } finally {
      setLoading(false);
    }
  }

  if(loading) return <div className="container mt-5 text-center"><h3>Cargando catálogo...</h3></div>

  return (
    <div className="row">
      {productos.map(p => (
        <div className="col-md-4 mb-4" key={p.id}>
          <div className="card h-100 shadow-sm">
            <img 
              src={p.img && p.img.startsWith('http') ? p.img : "/img/producto1.jpg"} 
              className="card-img-top" 
              alt={p.nombre} 
              style={{height: "200px", objectFit: "contain", padding: "10px"}} 
            />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{p.nombre}</h5>
              <p className="card-text text-muted">{p.descripcion || "Sin descripción"}</p>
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
  )
}
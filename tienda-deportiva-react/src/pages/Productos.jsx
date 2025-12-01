import React from 'react'
import { baseProductos } from '../data/productos'
import { useCart } from '../contexts/CartContext'

export default function Productos() {
  const { addToCart } = useCart()
  const productosAdmin = JSON.parse(localStorage.getItem('productos')) || []
  const listaFinal = productosAdmin.length > 0 ? productosAdmin : baseProductos

  return (
    <div className="row">
      {listaFinal.map(p => (
        <div className="col-md-4" key={p.id}>
          <div className="card h-100">
            <img src={p.img} className="card-img-top" alt={p.nombre} />
            <div className="card-body">
              <h5>{p.nombre}</h5>
              <p>${p.precio}</p>
              <button className="btn btn-primary" onClick={() => addToCart(p)}>Añadir</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

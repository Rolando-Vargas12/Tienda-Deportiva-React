import React, { useState, useEffect } from 'react'
import { baseProductos } from '../data/productos'

export default function AdminHome() {
  const [productos, setProductos] = useState([])
  const [nuevoProducto, setNuevoProducto] = useState({ nombre: '', precio: '', img: '' })

  // cargar productos desde localStorage o base por defecto
  useEffect(() => {
    const guardados = JSON.parse(localStorage.getItem('productos')) || []
    setProductos(guardados.length ? guardados : baseProductos)
  }, [])

  // guardar productos cada vez que cambian
  useEffect(() => {
    localStorage.setItem('productos', JSON.stringify(productos))
  }, [productos])

  // agregar nuevo producto
  const agregarProducto = (e) => {
    e.preventDefault()
    if (!nuevoProducto.nombre || !nuevoProducto.precio || !nuevoProducto.img) {
      alert('Por favor, completa todos los campos.')
      return
    }
    const nuevo = { ...nuevoProducto, id: Date.now() }
    setProductos([...productos, nuevo])
    setNuevoProducto({ nombre: '', precio: '', img: '' })
  }

  // eliminar producto
  const eliminarProducto = (id) => {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
      setProductos(productos.filter(p => p.id !== id))
    }
  }

  // editar producto (actualizar campo)
  const editarProducto = (id, campo, valor) => {
    const actualizados = productos.map(p =>
      p.id === id ? { ...p, [campo]: valor } : p
    )
    setProductos(actualizados)
  }

  return (
    <div className="container">
      <h2 className="my-4 text-center">Panel de Administración</h2>

      {/* Formulario para agregar producto */}
      <form className="card p-3 mb-4" onSubmit={agregarProducto}>
        <h5>Agregar nuevo producto</h5>
        <div className="row g-2">
          <div className="col-md-4">
            <input type="text" placeholder="Nombre" className="form-control"
              value={nuevoProducto.nombre}
              onChange={e => setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input type="number" placeholder="Precio" className="form-control"
              value={nuevoProducto.precio}
              onChange={e => setNuevoProducto({ ...nuevoProducto, precio: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <input type="text" placeholder="URL Imagen (ej: /img/producto4.jpg)" className="form-control"
              value={nuevoProducto.img}
              onChange={e => setNuevoProducto({ ...nuevoProducto, img: e.target.value })}
            />
          </div>
          <div className="col-md-1 d-grid">
            <button className="btn btn-success">+</button>
          </div>
        </div>
      </form>

      {/* Tabla de productos */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Imagen</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>
                <input
                  className="form-control"
                  value={p.nombre}
                  onChange={(e) => editarProducto(p.id, 'nombre', e.target.value)}
                />
              </td>
              <td>
                <input
                  className="form-control"
                  type="number"
                  value={p.precio}
                  onChange={(e) => editarProducto(p.id, 'precio', e.target.value)}
                />
              </td>
              <td>
                <img src={p.img} alt={p.nombre} width="60" className="rounded" />
              </td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => eliminarProducto(p.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

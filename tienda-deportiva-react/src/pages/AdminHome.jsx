import React, { useState, useEffect } from 'react'
import { getProductos, createProducto, deleteProducto } from '../services/productService?js'

export default function AdminHome() {
  const [productos, setProductos] = useState([])
  const [nuevo, setNuevo] = useState({ codigo: '', nombre: '', precio: '', cantidad: '', img: '' })

  useEffect(() => { cargarDatos() }, [])

  const cargarDatos = async () => {
    try {
      const data = await getProductos();
      setProductos(data);
    } catch (error) { console.error(error); }
  }

  const handleGuardar = async (e) => {
    e.preventDefault();
    try {
      // Convertimos a los tipos que Java espera (Double, Integer)
      await createProducto({
        codigo: nuevo.codigo,
        nombre: nuevo.nombre,
        precio: parseFloat(nuevo.precio),
        cantidad: parseInt(nuevo.cantidad),
        img: nuevo.img || "https://via.placeholder.com/150",
        descripcion: "Producto agregado desde Admin"
      });
      
      alert("✅ Producto creado correctamente");
      setNuevo({ codigo: '', nombre: '', precio: '', cantidad: '', img: '' });
      cargarDatos();
    } catch (error) {
      alert("❌ Error: " + error.message);
    }
  }

  const handleEliminar = async (id) => {
    if(!window.confirm("¿Seguro que deseas eliminar este producto?")) return;
    try {
      await deleteProducto(id);
      cargarDatos();
    } catch (error) {
      alert("Error al eliminar");
    }
  }

  return (
    <div className="container">
      <h2 className="my-4 text-center">Panel de Administración (Backend Conectado)</h2>

      {/* Formulario de Creación */}
      <div className="card p-4 mb-4 shadow-sm">
        <h5 className="mb-3">Agregar Nuevo Producto</h5>
        <form onSubmit={handleGuardar} className="row g-3">
          <div className="col-md-2">
            <input type="text" placeholder="Código (ej. P-001)" className="form-control" required
              value={nuevo.codigo} onChange={e => setNuevo({...nuevo, codigo: e.target.value})} />
          </div>
          <div className="col-md-3">
            <input type="text" placeholder="Nombre" className="form-control" required
              value={nuevo.nombre} onChange={e => setNuevo({...nuevo, nombre: e.target.value})} />
          </div>
          <div className="col-md-2">
            <input type="number" placeholder="Precio" className="form-control" required step="0.01"
              value={nuevo.precio} onChange={e => setNuevo({...nuevo, precio: e.target.value})} />
          </div>
          <div className="col-md-2">
            <input type="number" placeholder="Stock" className="form-control" required
              value={nuevo.cantidad} onChange={e => setNuevo({...nuevo, cantidad: e.target.value})} />
          </div>
          <div className="col-md-3">
            <button className="btn btn-success w-100">Guardar Producto</button>
          </div>
        </form>
      </div>

      {/* Lista de Productos */}
      <table className="table table-hover">
        <thead className="table-dark">
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id}>
              <td>{p.codigo}</td>
              <td>{p.nombre}</td>
              <td>${p.precio}</td>
              <td>{p.cantidad}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleEliminar(p.id)}>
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
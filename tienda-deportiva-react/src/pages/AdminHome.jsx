import React, { useState, useEffect } from 'react'
import { getProductos, createProducto, deleteProducto } from '../services/ProductService'
import { getImagenProducto } from '../utils/imageMapper'
export default function AdminHome() {
  const [productos, setProductos] = useState([])
  const [nuevo, setNuevo] = useState({ 
    codigo: '', 
    nombre: '', 
    precio: '', 
    cantidad: '', 
    img: '' 
  })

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
      await createProducto({
        codigo: nuevo.codigo,
        nombre: nuevo.nombre,
        precio: parseFloat(nuevo.precio),
        cantidad: parseInt(nuevo.cantidad),

        img: nuevo.img || "", 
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
      <h2 className="my-4 text-center">Panel de Administración</h2>

      {/* Formulario de Creación */}
      <div className="card p-4 mb-4 shadow-sm">
        <h5 className="mb-3">Agregar Nuevo Producto</h5>
        <form onSubmit={handleGuardar}>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Código</label>
              <input type="text" className="form-control" placeholder="Ej. P-001" required
                value={nuevo.codigo} onChange={e => setNuevo({...nuevo, codigo: e.target.value})} />
            </div>
            <div className="col-md-5">
              <label className="form-label">Nombre</label>
              <input type="text" className="form-control" placeholder="Nombre del producto" required
                value={nuevo.nombre} onChange={e => setNuevo({...nuevo, nombre: e.target.value})} />
            </div>
            <div className="col-md-2">
              <label className="form-label">Precio</label>
              <input type="number" className="form-control" placeholder="$" required step="0.01"
                value={nuevo.precio} onChange={e => setNuevo({...nuevo, precio: e.target.value})} />
            </div>
            <div className="col-md-2">
              <label className="form-label">Stock</label>
              <input type="number" className="form-control" placeholder="Cant." required
                value={nuevo.cantidad} onChange={e => setNuevo({...nuevo, cantidad: e.target.value})} />
            </div>

            <div className="col-md-9">
              <label className="form-label">URL de Imagen</label>
              {/* Instrucción clara para el admin */}
              <input type="text" className="form-control" placeholder="Pega una URL (http...) o déjalo vacío"
                value={nuevo.img} onChange={e => setNuevo({...nuevo, img: e.target.value})} />
            </div>
            <div className="col-md-3 d-flex align-items-end">
              <button className="btn btn-success w-100">Guardar Producto</button>
            </div>
          </div>
        </form>
      </div>

      {/* Lista de Productos */}
      <table className="table table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>Imagen</th>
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
              <td>
                {/* <--- 2. USAMOS EL MAPPEADOR AQUÍ TAMBIÉN */}
                <img 
                  src={getImagenProducto(p.img)} 
                  alt="mini" 
                  width="50" 
                  height="50" 
                  style={{objectFit: "contain", borderRadius: "5px", border: "1px solid #ddd", backgroundColor: "#fff"}} 
                />
              </td>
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
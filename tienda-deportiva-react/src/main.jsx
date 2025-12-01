import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

// --- IMPORTACIONES DE ESTILOS ---
// 1. Bootstrap (primero, para que tus estilos lo puedan sobreescribir)
import 'bootstrap/dist/css/bootstrap.min.css'; 


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
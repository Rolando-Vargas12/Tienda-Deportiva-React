import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import ProductoDetalle from "./pages/ProductoDetalle";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Carrito from "./pages/Carrito";
import Perfil from "./pages/Perfil";
import AdminHome from "./pages/AdminHome";
import Vendedor from "./pages/Vendedor";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import Nosotros from "./pages/Nosotros";
import Pagos from "./pages/Pagos";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        {/* ENVOLTORIO FLEX: Ocupa al menos el 100% de la altura de la pantalla */}
        <div className="d-flex flex-column min-vh-100">
          
          <Navbar />
          
          {/* MAIN: Crece (flex-grow-1) para empujar el footer hacia abajo */}
          <main className="container my-4 flex-grow-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/pagos" element={<Pagos />} />
              <Route path="/producto/:id" element={<ProductoDetalle />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Registro />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
              <Route path="/vendedor" element={<ProtectedRoute role="Vendedor"><Vendedor /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute role="Administrador"><AdminHome /></ProtectedRoute>} />
            </Routes>
          </main>

          <Footer />
          
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
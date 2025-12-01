import React, { createContext, useContext, useEffect, useState } from "react";

/*
 CartContext
 - cart: array de productos
 - addToCart(product)
 - removeFromCart(index)
 - clearCart()
 - total()
 Persistencia en 'carrito' (localStorage)
*/
const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Cargar carrito desde localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("carrito") || "[]";
      setCart(JSON.parse(raw));
    } catch (err) {
      console.error("Error leyendo carrito:", err);
      setCart([]);
    }
  }, []);

  // Guardar carrito en localStorage cuando cambia
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  const total = () => cart.reduce((s, p) => s + Number(p.precio || 0), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Pagos() {
  const navigate = useNavigate();
  const location = useLocation();
  const [compraReciente, setCompraReciente] = useState(false);

  useEffect(() => {
    // Detecta si el usuario vino desde el carrito
    if (location.state?.desdeCarrito) {
      setCompraReciente(true);
      // Oculta el mensaje luego de unos segundos
      setTimeout(() => setCompraReciente(false), 5000);
    }
  }, [location.state]);

  return (
    <div className="container my-5">
      {compraReciente && (
        <div className="alert alert-success text-center">
          ✅ ¡Gracias por tu compra! A continuación puedes revisar los métodos de pago disponibles.
        </div>
      )}

      <h1 className="text-center mb-3">💳 Métodos de Pago</h1>
      <p className="text-center">
        Conoce las formas de pago que aceptamos y cómo realizar tu compra.
      </p>

      <div className="row justify-content-center mt-4">
        <div className="col-md-8">
          <ul className="list-group mb-4 shadow-sm">
            <li className="list-group-item">
              <strong>💳 Tarjeta de crédito y débito:</strong> Visa, MasterCard,
              American Express, Redcompra.
            </li>
            <li className="list-group-item">
              <strong>🏦 Transferencia bancaria:</strong> Realiza el pago
              directamente a nuestra cuenta. Recibirás los datos al finalizar tu
              compra.
            </li>
            <li className="list-group-item">
              <strong>💵 Pago en efectivo:</strong> Solo disponible para retiro en
              tienda.
            </li>
            <li className="list-group-item">
              <strong>🌐 Webpay y MercadoPago:</strong> Paga de forma segura a
              través de estas plataformas.
            </li>
          </ul>

          <h5 className="mt-4">🧾 ¿Cómo realizar tu pago?</h5>
          <ol className="ps-3">
            <li>Selecciona tus productos y agrégalos al carrito.</li>
            <li>Haz clic en “Finalizar compra”.</li>
            <li>Elige el método de pago que prefieras y sigue las instrucciones.</li>
            <li>
              Recibirás una confirmación por correo electrónico una vez realizado el pago.
            </li>
          </ol>

          <h5 className="mt-4">❓ ¿Tienes dudas?</h5>
          <p>
            Escríbenos a{" "}
            <a href="mailto:pagos@tiendadeportiva.com">
              pagos@tiendadeportiva.com
            </a>{" "}
            o revisa la sección{" "}
            <a href="/ayuda" className="text-decoration-none">
              Ayuda
            </a>
            .
          </p>

          <div className="text-center mt-4">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/productos")}
            >
              🛍️ Volver a comprar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

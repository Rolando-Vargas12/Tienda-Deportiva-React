import React from "react";

export default function Nosotros() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Contenido principal */}
      <div className="container mt-5 flex-grow-1">
        <h1 className="text-center mb-4">Sobre Nosotros</h1>

        <div className="row justify-content-center mt-4">
          <div className="col-md-8">
            <h3>Historia</h3>
            <p>
              Tienda Deportiva nació en 2015 con el objetivo de acercar los
              mejores accesorios y productos deportivos a todos los amantes del
              deporte en Chile. Desde nuestros inicios, hemos trabajado para
              ofrecer calidad, variedad y precios accesibles, creciendo junto a
              nuestra comunidad de clientes y deportistas.
            </p>

            <h3>Misión</h3>
            <p>
              Nuestra misión es fomentar el deporte y el bienestar,
              proporcionando productos confiables y asesoría personalizada para
              que cada cliente encuentre lo que necesita para su disciplina
              favorita.
            </p>

            <h3>Equipo</h3>
            {/* Fila centrada para el equipo */}
            <div className="row justify-content-center mt-4">
              <div className="col-md-6 text-center">
                <img
                  src="https://img.freepik.com/vector-premium/icono-perfil-avatar-predeterminado-imagen-usuario-redes-sociales-icono-avatar-gris-silueta-perfil-blanco-ilustracion-vectorial_561158-3467.jpg?w=360"
                  className="rounded-circle mb-3 shadow" 
                  width="150" 
                  alt="Rolando Vargas"
                />
                <h4>Rolando Vargas</h4>
                <p className="text-muted">Fundador y Gerente General</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
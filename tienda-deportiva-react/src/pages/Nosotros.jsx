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
            <div className="row justify-content-center">
              <div className="col-md-4 text-center">
                <img
                  src="https://img.freepik.com/vector-premium/icono-perfil-avatar-predeterminado-imagen-usuario-redes-sociales-icono-avatar-gris-silueta-perfil-blanco-ilustracion-vectorial_561158-3467.jpg?w=360"
                  className="rounded-circle mb-2"
                  width="100"
                  alt="Rolando Vargas"
                />
                <h5>Rolando Vargas</h5>
                <p>Fundador y Gerente General</p>
              </div>

              <div className="col-md-4 text-center">
                <img
                  src="https://img.freepik.com/vector-premium/icono-perfil-avatar-predeterminado-imagen-usuario-redes-sociales-icono-avatar-gris-silueta-perfil-blanco-ilustracion-vectorial_561158-3467.jpg?w=360"
                  className="rounded-circle mb-2"
                  width="100"
                  alt="Isaac Sepúlveda"
                />
                <h5>Isaac Sepúlveda</h5>
                <p>Co-Fundador y Director Operativo</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        &copy; 2025 Tienda Deportiva - Todos los derechos reservados
      </footer>
    </div>
  );
}

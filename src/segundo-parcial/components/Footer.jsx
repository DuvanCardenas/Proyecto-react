import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-custom pt-5 pb-4">
      <div className="container">
        <div className="row g-4 align-items-center pb-4 border-bottom border-secondary border-opacity-25">
          {/* Marca y descripción breve */}
          <div className="col-12 col-md-5 text-center text-md-start">
            <a href="#perfil" className="text-decoration-none d-inline-flex align-items-center gap-2 mb-2">
              <i className="bi bi-code-slash text-info fs-4"></i>
              <span className="h5 fw-bold text-white mb-0">
                Duvan<span className="brand-dot">.dev</span>
              </span>
            </a>
            <p className="small mb-0 opacity-75">
              Ingeniero de Sistemas · Universidad Francisco de Paula Santander Ocaña.
              Desarrollo web moderno con React, Bootstrap y Firebase.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="col-12 col-md-4 text-center">
            <ul className="list-inline mb-0 small">
              <li className="list-inline-item mx-2">
                <a href="#perfil" className="text-white text-decoration-none opacity-75">
                  Inicio
                </a>
              </li>
              <li className="list-inline-item mx-2">
                <a href="#sobre-mi" className="text-white text-decoration-none opacity-75">
                  Sobre mí
                </a>
              </li>
              <li className="list-inline-item mx-2">
                <a href="#formacion" className="text-white text-decoration-none opacity-75">
                  Formación
                </a>
              </li>
              <li className="list-inline-item mx-2">
                <a href="#habilidades" className="text-white text-decoration-none opacity-75">
                  Habilidades
                </a>
              </li>
              <li className="list-inline-item mx-2">
                <a href="#contacto" className="text-white text-decoration-none opacity-75">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Redes y correo */}
          <div className="col-12 col-md-3 d-flex justify-content-center justify-content-md-end gap-2">
            <a
              href="https://github.com/DuvanCardenas"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="GitHub de Duvan Cardenas"
              title="GitHub"
            >
              <i className="bi bi-github"></i>
            </a>
            <a
              href="mailto:dcardenasa@ufpso.edu.co"
              className="footer-social-btn"
              aria-label="Enviar correo electrónico"
              title="Correo electrónico"
            >
              <i className="bi bi-envelope-fill"></i>
            </a>
            <a
              href="#perfil"
              className="footer-social-btn"
              aria-label="Volver arriba"
              title="Volver arriba"
            >
              <i className="bi bi-arrow-up"></i>
            </a>
          </div>
        </div>

        <div className="pt-3 text-center small opacity-75">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} Duvan Cardenas Ascanio. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
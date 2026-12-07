import React from 'react';
import miFoto from '../../assets/foto-de-u.jpeg';

const Perfil = () => {
  return (
    <section id="perfil" className="hero-section">
      <div className="hero-grid-overlay"></div>
      <div className="container position-relative">
        <div className="row align-items-center g-5">
          {/* Columna de presentación */}
          <div className="col-12 col-lg-7 order-2 order-lg-1">
            <div className="hero-status-pill mb-3">
              <span className="status-dot"></span>
              Disponible para proyectos y colaboraciones
            </div>

            <h1 className="hero-title mb-3">
              Hola, soy <br />
              <span className="text-gradient-blue">Duvan Cardenas Ascanio</span>
            </h1>

            <p className="hero-role mb-3">
              <i className="bi bi-cpu me-2"></i>Ingeniero de Sistemas
            </p>

            <p className="lead text-light opacity-75 mb-4" style={{ maxWidth: '580px' }}>
              Especializado en el desarrollo de aplicaciones web modernas, interfaces intuitivas
              y arquitecturas limpias basadas en componentes con React y JavaScript.
            </p>

            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 text-light opacity-75 small mb-4">
              <span>
                <i className="bi bi-geo-alt-fill text-info me-1"></i> Ocaña, Norte de Santander, Colombia
              </span>
              <span>
                <i className="bi bi-envelope-fill text-info me-1"></i> dcardenasa@ufpso.edu.co
              </span>
            </div>

            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
              <a href="#contacto" className="btn btn-hero-primary">
                <i className="bi bi-send-fill me-2"></i>Contactar ahora
              </a>
              <a href="#formacion" className="btn btn-hero-outline">
                <i className="bi bi-person-lines-fill me-2"></i>Ver trayectoria
              </a>
            </div>
          </div>

          {/* Columna de fotografía */}
          <div className="col-12 col-lg-5 text-center order-1 order-lg-2">
            <div className="hero-avatar-wrapper">
              <img
                src={miFoto}
                alt="Duvan Cardenas Ascanio"
                className="hero-avatar"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Perfil;
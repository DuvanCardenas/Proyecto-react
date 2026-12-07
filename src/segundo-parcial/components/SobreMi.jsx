import React from 'react';

const SobreMi = () => {
  return (
    <section id="sobre-mi" className="py-5 section-about">
      <div className="container reveal">
        <div className="text-center mb-5">
          <span className="section-badge">PERFIL PROFESIONAL</span>
          <h2 className="section-title mt-2">Sobre Mí</h2>
          <p className="section-subtitle mx-auto">
            Enfoque en calidad de código, experiencia de usuario y soluciones escalables.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="about-card p-4 p-md-5">
              <div className="row g-4 align-items-center">
                <div className="col-12 col-lg-7">
                  <h3 className="h4 fw-bold text-dark mb-3">
                    Construyendo experiencias digitales modernas con arquitectura limpia
                  </h3>
                  <p className="fs-5 text-secondary mb-3">
                    Soy un ingeniero de sistemas apasionado por crear interfaces web interactivas y dinámicas.
                    Tengo un fuerte enfoque en el desarrollo basado en componentes y arquitecturas limpias.
                  </p>
                  <p className="text-muted mb-0">
                    Combino fundamentos sólidos de ingeniería de software con diseño centrado en el usuario
                    para transformar ideas en aplicaciones funcionales, responsivas y fáciles de mantener.
                  </p>
                </div>

                <div className="col-12 col-lg-5">
                  <div className="d-flex flex-column gap-3">
                    <div className="pillar-card d-flex align-items-start gap-3">
                      <div className="pillar-icon flex-shrink-0">
                        <i className="bi bi-people-fill"></i>
                      </div>
                      <div>
                        <h4 className="h6 fw-bold text-dark mb-1">Trabajo en equipo</h4>
                        <p className="small text-muted mb-0">
                          Colaboración ágil, comunicación clara y control de versiones ordenado en GitHub.
                        </p>
                      </div>
                    </div>

                    <div className="pillar-card d-flex align-items-start gap-3">
                      <div className="pillar-icon flex-shrink-0">
                        <i className="bi bi-lightbulb-fill"></i>
                      </div>
                      <div>
                        <h4 className="h6 fw-bold text-dark mb-1">Resolución de problemas</h4>
                        <p className="small text-muted mb-0">
                          Análisis lógico, depuración estructurada y optimización continua del rendimiento.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SobreMi;
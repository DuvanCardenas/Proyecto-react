import React from 'react';

const Habilidades = () => {
  const categorias = [
    {
      titulo: 'Frontend & UI/UX',
      icono: 'bi-window-sidebar',
      skills: [
        { nombre: 'React', porcentaje: 90, icono: 'bi-filetype-jsx' },
        { nombre: 'Bootstrap 5', porcentaje: 85, icono: 'bi-bootstrap-fill' },
        { nombre: 'HTML5 / CSS3 / JS', porcentaje: 88, icono: 'bi-filetype-js' },
      ],
    },
    {
      titulo: 'Herramientas & Despliegue',
      icono: 'bi-tools',
      skills: [
        { nombre: 'Git / GitHub', porcentaje: 80, icono: 'bi-git' },
        { nombre: 'Firebase Hosting', porcentaje: 82, icono: 'bi-cloud-arrow-up-fill' },
        { nombre: 'Node.js & APIs REST', porcentaje: 78, icono: 'bi-hdd-network-fill' },
      ],
    },
  ];

  return (
    <section id="habilidades" className="py-5 section-skills">
      <div className="container reveal">
        <div className="text-center mb-5">
          <span className="section-badge">STACK TECNOLÓGICO</span>
          <h2 className="section-title mt-2">Habilidades Técnicas</h2>
          <p className="section-subtitle mx-auto">
            Tecnologías y herramientas que utilizo para construir, versionar y desplegar aplicaciones web.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {categorias.map((cat, idx) => (
            <div className="col-12 col-lg-6" key={idx}>
              <div className="skill-card h-100">
                <div className="d-flex align-items-center gap-3 mb-4 pb-2 border-bottom">
                  <div className="pillar-icon">
                    <i className={`bi ${cat.icono}`}></i>
                  </div>
                  <h3 className="h5 fw-bold text-dark mb-0">{cat.titulo}</h3>
                </div>

                <div className="d-flex flex-column gap-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx}>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fw-semibold text-dark">
                          <i className={`bi ${skill.icono} text-primary me-2`}></i>
                          {skill.nombre}
                        </span>
                        <span className="badge bg-primary bg-opacity-10 text-primary fw-bold">
                          {skill.porcentaje}%
                        </span>
                      </div>
                      <div className="progress progress-custom">
                        <div
                          className="progress-bar progress-bar-custom"
                          role="progressbar"
                          style={{ width: `${skill.porcentaje}%` }}
                          aria-valuenow={skill.porcentaje}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Habilidades;
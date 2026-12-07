import React from 'react';

const Formacion = () => {
  const estudios = [
    {
      titulo: 'Ingeniería de Sistemas',
      institucion: 'Universidad Francisco de Paula Santander Ocaña (UFPSO)',
      periodo: 'Formación Universitaria',
      estado: 'En curso',
      icono: 'bi-mortarboard-fill',
      descripcion:
        'Formación enfocada en programación orientada a objetos, estructuras de datos, bases de datos, arquitectura de software y desarrollo de aplicaciones web.',
    },
    {
      titulo: 'Desarrollo Web Full Stack & Backend',
      institucion: 'Servicio Nacional de Aprendizaje (SENA)',
      periodo: 'Formación Complementaria',
      estado: 'Certificado',
      icono: 'bi-laptop-fill',
      descripcion:
        'Especialización práctica en desarrollo web moderno con PHP, Node.js, bases de datos NoSQL (MongoDB), APIs RESTful y despliegue en la nube.',
    },
  ];

  return (
    <section id="formacion" className="py-5 section-education">
      <div className="container reveal">
        <div className="text-center mb-5">
          <span className="section-badge">TRAYECTORIA ACADÉMICA</span>
          <h2 className="section-title mt-2">Formación Académica</h2>
          <p className="section-subtitle mx-auto">
            Preparación académica y técnica orientada al desarrollo de software profesional.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {estudios.map((item, index) => (
            <div className="col-12 col-lg-6" key={index}>
              <div className="edu-card h-100 p-4 p-md-5">
                <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                  <div className="d-flex align-items-center gap-3">
                    <div className="edu-icon-circle">
                      <i className={`bi ${item.icono}`}></i>
                    </div>
                    <div>
                      <span className="edu-tag d-inline-block mb-1">{item.periodo}</span>
                      <h3 className="h5 fw-bold text-dark mb-0">{item.titulo}</h3>
                    </div>
                  </div>
                </div>

                <h4 className="h6 text-primary fw-semibold mb-3">
                  <i className="bi bi-building me-2"></i>
                  {item.institucion}
                </h4>

                <p className="text-secondary mb-0">{item.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Formacion;
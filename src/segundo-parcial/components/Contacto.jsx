import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const Contacto = () => {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.from_name.trim()) {
      newErrors.from_name = 'Por favor, ingresa tu nombre.';
    } else if (formData.from_name.trim().length < 3) {
      newErrors.from_name = 'El nombre debe tener al menos 3 caracteres.';
    }

    if (!formData.from_email.trim()) {
      newErrors.from_email = 'Por favor, ingresa tu correo electrónico.';
    } else if (!emailRegex.test(formData.from_email.trim())) {
      newErrors.from_email = 'Ingresa un correo electrónico válido.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Por favor, escribe un mensaje.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'El mensaje debe contener al menos 10 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!validateForm()) {
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'danger',
        message:
          'Faltan las credenciales de EmailJS en el archivo .env. Verifica tu configuración.',
      });
      return;
    }

    setIsSending(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.from_name.trim(),
          from_email: formData.from_email.trim(),
          message: formData.message.trim(),
        },
        {
          publicKey,
        }
      );

      setStatus({
        type: 'success',
        message:
          '¡Mensaje enviado con éxito! Gracias por contactarme, te responderé pronto.',
      });
      setFormData({
        from_name: '',
        from_email: '',
        message: '',
      });
      setErrors({});
    } catch (error) {
      console.error('Error al enviar con EmailJS:', error);
      setStatus({
        type: 'danger',
        message:
          'Ocurrió un error al enviar el mensaje. Por favor, intenta nuevamente más tarde.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contacto" className="py-5 section-contact">
      <div className="container reveal">
        <div className="text-center mb-5">
          <span className="section-badge">CONTACTO</span>
          <h2 className="section-title mt-2">¿Hablamos sobre tu próximo proyecto?</h2>
          <p className="section-subtitle mx-auto">
            Completa el formulario y el mensaje llegará directamente a mi correo electrónico.
          </p>
        </div>

        <div className="row g-4 align-items-stretch justify-content-center">
          {/* Tarjeta lateral de información directa */}
          <div className="col-12 col-lg-5">
            <div className="contact-info-card h-100 p-4 p-md-5 d-flex flex-column justify-content-between">
              <div>
                <h3 className="h4 fw-bold mb-3 text-white">Información de Contacto</h3>
                <p className="text-light opacity-75 mb-4">
                  Estoy disponible para oportunidades laborales, desarrollo web freelance y proyectos de ingeniería de software.
                </p>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="contact-icon-box">
                    <i className="bi bi-envelope-fill"></i>
                  </div>
                  <div>
                    <small className="text-uppercase text-info fw-semibold d-block">Correo Electrónico</small>
                    <a
                      href="mailto:dcardenasa@ufpso.edu.co"
                      className="text-white text-decoration-none fw-medium"
                    >
                      dcardenasa@ufpso.edu.co
                    </a>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="contact-icon-box">
                    <i className="bi bi-geo-alt-fill"></i>
                  </div>
                  <div>
                    <small className="text-uppercase text-info fw-semibold d-block">Ubicación</small>
                    <span className="text-white fw-medium">Ocaña, Norte de Santander, Colombia</span>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="contact-icon-box">
                    <i className="bi bi-mortarboard-fill"></i>
                  </div>
                  <div>
                    <small className="text-uppercase text-info fw-semibold d-block">Institución</small>
                    <span className="text-white fw-medium">
                      Universidad Francisco de Paula Santander Ocaña
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-top border-secondary border-opacity-25">
                <small className="text-light opacity-75 d-block mb-2">Conecta conmigo</small>
                <div className="d-flex gap-2">
                  <a
                    href="https://github.com/DuvanCardenas"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-light btn-sm rounded-pill px-3"
                  >
                    <i className="bi bi-github me-1"></i> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta del formulario */}
          <div className="col-12 col-lg-7">
            <div className="contact-form-card h-100 p-4 p-md-5">
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                  <label htmlFor="from_name" className="form-label fw-semibold">
                    Nombre completo <span className="text-danger">*</span>
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-person"></i>
                    </span>
                    <input
                      type="text"
                      id="from_name"
                      name="from_name"
                      className={`form-control ${errors.from_name ? 'is-invalid' : ''}`}
                      placeholder="Ej. María Fernanda Gómez"
                      value={formData.from_name}
                      onChange={handleChange}
                      disabled={isSending}
                    />
                    {errors.from_name && (
                      <div className="invalid-feedback">{errors.from_name}</div>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="from_email" className="form-label fw-semibold">
                    Correo electrónico <span className="text-danger">*</span>
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      type="email"
                      id="from_email"
                      name="from_email"
                      className={`form-control ${errors.from_email ? 'is-invalid' : ''}`}
                      placeholder="ejemplo@correo.com"
                      value={formData.from_email}
                      onChange={handleChange}
                      disabled={isSending}
                    />
                    {errors.from_email && (
                      <div className="invalid-feedback">{errors.from_email}</div>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label fw-semibold">
                    Mensaje <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                    placeholder="Escribe aquí tu consulta, propuesta o mensaje..."
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSending}
                  ></textarea>
                  {errors.message && (
                    <div className="invalid-feedback">{errors.message}</div>
                  )}
                </div>

                {status.message && (
                  <div
                    className={`alert alert-${status.type} d-flex align-items-center mb-4`}
                    role="alert"
                  >
                    <i
                      className={`bi ${
                        status.type === 'success'
                          ? 'bi-check-circle-fill'
                          : 'bi-exclamation-triangle-fill'
                      } me-2 fs-5`}
                    ></i>
                    <div>{status.message}</div>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 btn-send-custom"
                  disabled={isSending}
                >
                  {isSending ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Enviando mensaje...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send-fill me-2"></i>Enviar Mensaje
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
// src/pages/Contacto.jsx
import { useState } from 'react';

function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Mensaje simulado con éxito!\nGracias por escribirnos, ${formData.nombre}. Te contactaremos pronto.`);
    setFormData({ nombre: '', email: '', mensaje: '' });
  };

  return (
    <div className="container my-5 animate-fade-in">
      
      {/* TÍTULO PRINCIPAL CON SUBTÍTULO ESTILIZADO */}
      <div className="text-center mb-5">
        <h1 className="fw-extrabold text-dark mb-2" style={{ letterSpacing: '-0.5px' }}>Ponte en Contacto</h1>
        <p className="text-secondary fs-5">¿Tienes dudas con tu pedido o buscas un libro específico? Estamos aquí para ayudarte.</p>
        <hr className="mx-auto" style={{ width: '60px', height: '4px', backgroundColor: '#0d6efd', borderRadius: '2px', opacity: 1 }} />
      </div>

      <div className="row g-5">
        
        {/* COLUMNA IZQUIERDA: INFORMACIÓN CON DEGRADADO SUAVE (Estilo Nocturno Premium) */}
        <div className="col-lg-5">
          <div 
            className="p-4 rounded-5 text-white shadow-lg h-100 border-0" 
            style={{ 
              background: 'linear-gradient(135deg, #1e1e2f 0%, #111119 100%)',
              border: '1px solid rgba(255, 255, 255, 0.05)'
            }}
          >
            <h4 className="fw-bold mb-4 text-white">Información de la Tienda</h4>
            
            {/* Detalle 1: Ubicación */}
            <div className="d-flex align-items-start mb-4 gap-3 p-3 rounded-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <span className="fs-3">📍</span>
              <div>
                <h6 className="fw-bold text-white mb-1">Casa Matriz</h6>
                <p className="opacity-75 small mb-0">Av. Vitacura 1234, Oficina 501,<br />Santiago, Chile</p>
              </div>
            </div>

            {/* Detalle 2: Horarios */}
            <div className="d-flex align-items-start mb-4 gap-3 p-3 rounded-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <span className="fs-3">🕒</span>
              <div>
                <h6 className="fw-bold text-white mb-1">Horario de Atención</h6>
                <p className="opacity-75 small mb-0">Lunes a Viernes: 09:00 a 18:00 hrs.<br />Sábados y Domingos: Cerrado.</p>
              </div>
            </div>

            {/* Detalle 3: Canales Directos */}
            <div className="d-flex align-items-start mb-4 gap-3 p-3 rounded-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <span className="fs-3">📞</span>
              <div>
                <h6 className="fw-bold text-white mb-1">Contacto Directo</h6>
                <p className="opacity-75 small mb-0">Soporte: +56 2 2345 6789<br />Email: contacto@libreriaconecta.cl</p>
              </div>
            </div>

            {/* Redes Sociales con Bootstrap Icons */}
            <div className="mt-5 p-3 rounded-4 text-center" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <span className="opacity-50 small d-block mb-3">Síguenos en nuestras redes</span>
              <div className="d-flex justify-content-center gap-4 fs-4">
                <a href="#instagram" className="text-white opacity-75 href-blank"><i className="bi bi-instagram"></i></a>
                <a href="#facebook" className="text-white opacity-75 href-blank"><i className="bi bi-facebook"></i></a>
                <a href="#x" className="text-white opacity-75 href-blank"><i className="bi bi-twitter-x"></i></a>
                <a href="#linkedin" className="text-white opacity-75 href-blank"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>

          </div>
        </div>

        {/* COLUMNA DERECHA: FORMULARIO CON DEGRADADO ESMERALDA CLARO */}
        <div className="col-lg-7">
          <div 
            className="p-4 rounded-5 shadow-lg h-100" 
            style={{ 
              background: 'linear-gradient(180deg, #f4fbfb 0%, #ffffff 100%)',
              border: '1px solid #e0f2f1'
            }}
          >
            <h4 className="fw-bold text-dark mb-4">Déjanos un Mensaje</h4>
            
            <form onSubmit={handleSubmit}>
              {/* Campo Nombre */}
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label fw-bold text-secondary small">Nombre Completo</label>
                <input
                  type="text"
                  className="form-control form-control-lg bg-white shadow-sm border border-light"
                  style={{ borderRadius: '12px', fontSize: '15px' }}
                  id="nombre"
                  name="nombre"
                  placeholder="Ej: Juan Pérez"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Campo Correo */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-bold text-secondary small">Correo Electrónico</label>
                <input
                  type="email"
                  className="form-control form-control-lg bg-white shadow-sm border border-light"
                  style={{ borderRadius: '12px', fontSize: '15px' }}
                  id="email"
                  name="email"
                  placeholder="nombre@correo.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Campo Mensaje */}
              <div className="mb-4">
                <label htmlFor="mensaje" className="form-label fw-bold text-secondary small">¿En qué te podemos ayudar?</label>
                <textarea
                  className="form-control bg-white shadow-sm border border-light"
                  style={{ borderRadius: '12px', fontSize: '15px' }}
                  id="mensaje"
                  name="mensaje"
                  rows="4"
                  placeholder="Escribe tu consulta detallada aquí..."
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* Botón de Enviar */}
              <button 
                type="submit" 
                className="btn btn-primary btn-lg w-100 fw-bold shadow-sm py-3 text-uppercase"
                style={{ letterSpacing: '0.5px', fontSize: '15px', borderRadius: '12px' }}
              >
                Enviar Mensaje En línea 
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Contacto;
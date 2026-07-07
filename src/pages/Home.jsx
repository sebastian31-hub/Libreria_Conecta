// src/pages/Home.jsx
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      {/* CONTENEDOR PRINCIPAL */}
      <div className="container my-4">
        
        {/* 1. SECCIÓN HERO (BANNER PRINCIPAL) */}
        <div 
          className="text-white rounded-5 p-5 mb-5 shadow-lg position-relative" 
          style={{ 
            background: 'linear-gradient(135deg, #1e1e2f 0%, #111119 100%)',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          <div className="row align-items-center py-4">
            <div className="col-md-8 text-center text-md-start">
              <span className="badge bg-primary mb-3 px-3 py-2 rounded-pill text-uppercase fw-bold" style={{ letterSpacing: '1px' }}>
                Novedades Semanales
              </span>
              <h1 className="display-4 fw-extrabold mb-3 text-white tracking-tight">
                Tu próximo capítulo <br />comienza aquí
              </h1>
              <p className="lead mb-4 opacity-75 fs-5">
                Explora nuestro catálogo seleccionado con los mejores títulos de literatura clásica, misterio y novelas todo en un mismo lugar.
              </p>
              <Link to="/catalogo" className="btn btn-primary btn-lg px-4 py-3 fw-bold shadow-sm rounded-3 me-3 transition-all">
                Ver Catálogo Completo 
              </Link>
            </div>
            <div className="col-md-4 d-none d-md-block text-center select-none">
              <span style={{ fontSize: '120px', filter: 'drop-shadow(0px 10px 20px rgba(0,0,0,0.5))' }}>📚</span>
            </div>
          </div>
        </div>

        {/* 2. SECCIÓN DE BANNERS PROMOCIONALES (TUS DOS IMÁGENES REALES) */}
        <div className="row g-4 mb-5">
          
          {/* Primera Etiqueta: Banner 30% Descuento */}
          <div className="col-md-6">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-light" style={{ height: "180px" }}>
              <div className="row g-0 h-100 align-items-center">
                <div className="col-5 h-100 p-2 text-center d-flex align-items-center justify-content-center bg-white rounded-start-4">
                  <img 
                    src="/imagenes/promocion.png" 
                    alt="30% Descuento" 
                    className="img-fluid object-fit-contain"
                    style={{ maxHeight: "100%", maxWidth: "100%" }}
                  />
                </div>
                <div className="col-7 p-3">
                  <span className="badge bg-danger text-uppercase fw-bold mb-2">Promoción</span>
                  <h5 className="card-title fw-bold mb-1">30% de Descuento</h5>
                  <p className="card-text text-muted small mb-0">Solo en títulos seleccionados.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Segunda Etiqueta: Banner de Imagen Completa Personalizada */}
          <div className="col-md-6">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white" style={{ height: "180px" }}>
              <div className="w-100 h-100 p-2 text-center d-flex align-items-center justify-content-center">
                <img 
                  src="/imagenes/preventas.jpg" 
                  alt="Publicidad Librería" 
                  className="img-fluid object-fit-contain rounded-3"
                  style={{ maxHeight: "100%", maxWidth: "100%" }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* 3. SECCIÓN DE CARACTERÍSTICAS / BENEFICIOS */}
        <div className="text-center mb-4">
          <h3 className="fw-bold mb-2">¿Por qué preferir Librería Conecta?</h3>
          <p className="text-muted">Llevamos el conocimiento y la cultura directo a tu pantalla con la mejor experiencia.</p>
        </div>

        <div className="row g-4 text-center mb-5">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4 rounded-4 bg-white">
              <div className="fs-1 mb-3 text-primary"></div>
              <h5 className="fw-bold">Envíos a todo Chile</h5>
              <p className="text-muted small mb-0">Despachamos tus libros favoritos en tiempo récord, directo a tu hogar con empaque protegido.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4 rounded-4 bg-white">
              <div className="fs-1 mb-3 text-success"></div>
              <h5 className="fw-bold">Variedad de Tiendas</h5>
              <p className="text-muted small mb-0">Contamos con más de 30 tiendas a lo largo de Chile.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4 rounded-4 bg-white">
              <div className="fs-1 mb-3 text-warning"></div>
              <h5 className="fw-bold">Calidad que Destaca</h5>
              <p className="text-muted small mb-0">Excelente servicio desde que entras hasta que te vas.</p>
            </div>
          </div>
        </div>

      </div> {/* AQUÍ SE CIERRA EL CONTAINER PARA DEJAR QUE EL NEWSLETTER SEA COMPLETO */}

      {/* 4. FRANJA NEWSLETTER "CLUB CONECTA" (ANCHO COMPLETO) */}
      <div className="w-100 text-white py-4" style={{ backgroundColor: '#0a8a8a', marginTop: '4rem' }}>
        <div className="container">
          <div className="row align-items-center justify-content-between g-3">
            
            {/* Texto Izquierdo */}
            <div className="col-md-6 text-center text-md-start">
              <h4 className="fw-bold mb-1"> Club Conecta</h4>
              <p className="mb-0 small opacity-90">Recibe nuestras Noticias y Novedades y accede a nuestros Beneficios</p>
            </div>

            {/* Formulario Simulado */}
            <div className="col-md-5">
              <div className="d-flex gap-2">
                <input 
                  type="email" 
                  className="form-control bg-white border-0 text-dark" 
                  placeholder="Introduzca su Email" 
                />
                <button 
                  className="btn text-uppercase fw-bold text-white px-4 border-0" 
                  style={{ backgroundColor: '#044242' }}
                  onClick={() => alert('¡Te has suscrito con exito!')}
                >
                  Suscribirse
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
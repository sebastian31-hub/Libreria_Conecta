import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4 pb-2 mt-5 border-top border-secondary">
      <div className="container text-center text-md-start">
        <div className="row text-center text-md-start">
          
          {/* Columna 1: Información de Contacto */}
          <div className="col-md-6 col-lg-6 col-xl-6 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Librería Conecta</h5>
            <p>
              <i className="bi bi-geo-alt-fill me-2"></i> Av. Vitacura 1234, Santiago, Chile
            </p>
            <p>
              <i className="bi bi-envelope-fill me-2"></i> contacto@libreriaconecta.cl
            </p>
            <p>
              <i className="bi bi-telephone-fill me-2"></i> +56 2 2345 6789
            </p>
          </div>

          {/* Columna 2: Redes Sociales */}
          <div className="col-md-6 col-lg-6 col-xl-6 mx-auto mt-3 text-center text-md-end">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Síguenos</h5>
            <div className="d-flex justify-content-center justify-content-md-end gap-3 fs-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white btn btn-outline-warning btn-sm rounded-circle p-2">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white btn btn-outline-warning btn-sm rounded-circle p-2">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-white btn btn-outline-warning btn-sm rounded-circle p-2">
                <i className="bi bi-twitter-x"></i>
              </a>
            </div>
          </div>

        </div>

        <hr className="mb-4 border-secondary" />

        {/* Copyright */}
        <div className="row align-items-center">
          <div className="col-md-12 text-center">
            <p className="small mb-0 text-muted">
              © {new Date().getFullYear()} Librería Conecta. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
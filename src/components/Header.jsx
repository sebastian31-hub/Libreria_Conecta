// src/components/Header.jsx
import { Link } from 'react-router-dom';

function Header({ cantidadCarrito }) {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          
          {/* ⬇️ AQUÍ COLOCAMOS TU LOGO EN LUGAR DEL TEXTO PLANO ⬇️ */}
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <img 
              src="/imagenes/logo.png" // ⬅️ Cambia "logo.png" por el nombre real de tu archivo
              alt="Librería Conecta Logo" 
              className="img-fluid object-fit-contain"
              style={{ height: "40px", width: "auto" }} // Altura ideal para que no rompa la barra
            />
            {/* Si quieres mantener el nombre al lado del logo, deja esta línea. Si no, puedes borrarla */}
            <span className="fw-bold ms-1">Librería Conecta</span>
          </Link>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link className="nav-link" to="/">Inicio</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/catalogo">Catálogo</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contacto">Contacto</Link>
              </li>
              <li className="nav-item ms-lg-2">
                <Link className="btn btn-outline-light btn-sm d-flex align-items-center gap-2" to="/carrito">
                  🛒 Carrito
                  {cantidadCarrito > 0 && (
                    <span className="badge bg-danger rounded-pill">{cantidadCarrito}</span>
                  )}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
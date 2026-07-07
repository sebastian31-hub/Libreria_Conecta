// src/App.jsx
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';       
import Catalogo from './pages/Catalogo'; 
import Contacto from './pages/Contacto'; 
import Carrito from './pages/Carrito'; // <--- 1. Importamos la nueva página

function App() {
  // Estado global para almacenar los libros del carrito
  const [carrito, setCarrito] = useState([]);

  // Función para añadir un libro al carrito
  const agregarAlCarrito = (libro) => {
    setCarrito([...carrito, libro]);
    alert(`"${libro.titulo}" ha sido añadido al carrito.`);
  };

  // Función para vaciar el carrito tras la compra
  const limpiarCarrito = () => {
    setCarrito([]);
  };

  return (
    <div>
      {/* Pasamos la cantidad de elementos al Header para que muestre un contador (ej: Carrito (3)) */}
      <Header cantidadCarrito={carrito.length} />
      
      <main className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Le pasamos la función de agregar al catálogo */}
          <Route path="/catalogo" element={<Catalogo agregarAlCarrito={agregarAlCarrito} />} />
          <Route path="/contacto" element={<Contacto />} />
          {/* Le pasamos el estado y la función de limpieza al carrito */}
          <Route path="/carrito" element={<Carrito carrito={carrito} limpiarCarrito={limpiarCarrito} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
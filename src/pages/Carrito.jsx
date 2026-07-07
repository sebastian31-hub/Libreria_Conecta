// src/pages/Carrito.jsx

function Carrito({ carrito, limpiarCarrito }) {
  // Calcular el total sumando los precios (quitando el '$' y el '.')
  const calcularTotal = () => {
    return carrito.reduce((acc, libro) => {
      const precioNumerico = parseInt(libro.precio.replace('$', '').replace('.', ''));
      return acc + precioNumerico;
    }, 0);
  };

  const handleComprar = () => {
    alert('¡Compra realizada con éxito! Gracias por tu preferencia.');
    limpiarCarrito();
  };

  return (
    <div className="container my-5" style={{ maxWidth: '800px' }}>
      <h2 className="mb-4 text-black">Tu Carrito de Compras</h2>

      {carrito.length === 0 ? (
        <div className="alert alert-info text-center" role="alert">
          El carrito está vacío. ¡Ve al catálogo y añade algunos libros!
        </div>
      ) : (
        <div className="card shadow-sm p-4">
          <ul className="list-group list-group-flush mb-4">
            {carrito.map((libro, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center py-3">
                <div className="d-flex align-items-center">
                  <img src={libro.imagen} alt={libro.titulo} className="rounded me-3 object-fit-cover" style={{ width: '50px', height: '70px' }} />
                  <div>
                    <h6 className="mb-0">{libro.titulo}</h6>
                    <small className="text-muted">{libro.autor}</small>
                  </div>
                </div>
                <span className="fw-bold text-primary">{libro.precio}</span>
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-between align-items-center mb-4 pt-3 border-top">
            <h4 className="mb-0">Total:</h4>
            <h3 className="text-success fw-bold">${calcularTotal().toLocaleString('es-CL')}</h3>
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-outline-danger w-50" onClick={limpiarCarrito}>Vaciar Carrito</button>
            <button className="btn btn-success w-50 fw-bold" onClick={handleComprar}>Finalizar Compra</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Carrito;
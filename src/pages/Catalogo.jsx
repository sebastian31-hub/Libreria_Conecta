// src/pages/Catalogo.jsx

// 1. Simulación de datos (Base de datos local)
const LIBROS_DATA = [
  {
    id: 1,
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    precio: "$15.000",
    imagen: "imagenes/100anosdesoledad.jpg"
  },
  {
    id: 2,
    titulo: "El resplandor",
    autor: "Stephen King",
    precio: "$18.500",
    imagen: "imagenes/catalogo2.jpg"
  },
  {
    id: 3,
    titulo: "El gran Gatsby",
    autor: "F. Scott Fitzgerald",
    precio: "$12.000",
    imagen: "imagenes/catalogo3.webp"
  },
    {
    id: 4,
    titulo: "Orgullo y prejuicio",
    autor: "Jane Austen",
    precio: "$25.000",
    imagen: "imagenes/catalogo4.jpg"
  },
  {
    id: 5,
    titulo: "El hombre en busca de sentido",
    autor: "Viktor Frankl",
    precio: "$13.800",
    imagen: "imagenes/catalogo5.jpg"
  },
  {
    id: 6,
    titulo: "El Principito",
    autor: "Antoine de Saint-Exupery",
    precio: "$12.000",
    imagen: "imagenes/catalogo6.jpg"
  },
    {
    id: 7,
    titulo: "Las cronicas de Narnia",
    autor: "C.S Lweis",
    precio: "$16.000",
    imagen: "imagenes/catalogo7.jpg"
  },
  {
    id: 8,
    titulo: "IT",
    autor: "Stephen King",
    precio: "$21.000",
    imagen: "imagenes/catalogo8.jpg"
  },
  {
    id: 9,
    titulo: "Harry Potter y la Piedra Filosofal",
    autor: "J.K Rowling",
    precio: "$19.500",
    imagen: "imagenes/catalogo9.jpg"
  }
];

function Catalogo({ agregarAlCarrito }) {
  return (
    <div className="container my-4">
      <h2 className="mb-4 text-black">Nuestro Catálogo de Libros</h2>
      
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {LIBROS_DATA.map((libro) => (
          <div className="col" key={libro.id}>
            <div className="card h-100 shadow-sm">
              <div className="text-center bg-light p-3" style={{ height: "350px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={libro.imagen} className="img-fluid rounded shadow-sm" alt={libro.titulo} style={{ maxHeight: "100%", width: "auto" }} />
              </div>
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{libro.titulo}</h5>
                <p className="card-text text-muted">Autor: {libro.autor}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="fw-bold text-primary fs-5">{libro.precio}</span>
                  {/* 2. Cambiamos el botón para que ejecute la función al hacer click */}
                  <button className="btn btn-primary btn-sm fw-bold" onClick={() => agregarAlCarrito(libro)}>
                    Añadir al carrito
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalogo;
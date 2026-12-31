import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/home.css";


const productos = [
  {
    id_producto: 1,
    nombre: "Pepperoni",
    descripcion: "Salsa de tomate, mozzarella y pepperoni.",
    precio: 10490,
    imagen: "/pizza.png",
    recorte: "trozo-pepperoni",
  },
  {
    id_producto: 2,
    nombre: "Margarita",
    descripcion: "Salsa de tomate, mozzarella y albahaca.",
    precio: 9490,
    imagen: "/pizza.png",
    recorte: "trozo-margarita",
  },
  {
    id_producto: 3,
    nombre: "Hawaiana",
    descripcion: "Salsa de tomate, mozzarella, jamón y piña.",
    precio: 10490,
    imagen: "/pizza.png",
    recorte: "trozo-hawaiana",
  },
];

// pasa el número a pesos chilenos, por ejemplo 9490 queda como $9.490
const pesos = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  useGrouping: "always",
});

function Home() {
 
  const [abierto, setAbierto] = useState(0);
  
  const [pausa, setPausa] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  
  function mover(cantidad) {
    setAbierto((abierto + cantidad + productos.length) % productos.length);
  }


  useEffect(() => {
    if (pausa) return;

    const reloj = setTimeout(() => mover(1), 4000);
    return () => clearTimeout(reloj);
  }, [abierto, pausa]);

  return (
    <>
      {/* portada con el nombre del local */}
      <section className="portada">
        <h1>Buona Pizza</h1>

        <p className="portada-texto">
          Pizza artesanal en Coelemu. Haz tu pedido y te lo llevamos a tu casa.
        </p>

        <Link to="/catalogo" className="portada-boton">Ver catálogo</Link>

        <div className="portada-imagen">
          <img src="/pizza.png" alt="Pizza con tres sabores: margarita, pepperoni y hawaiana" />
        </div>
      </section>

      {/* productos destacados en acordeón */}
      <section className="destacados">
        <div className="destacados-titulo">
          <h2>Destacados</h2>

          <div className="controles">
            <button type="button" onClick={() => mover(-1)} aria-label="Pizza anterior">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 12H4M11 5l-7 7 7 7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setPausa(!pausa)}
              aria-label={pausa ? "Reanudar movimiento" : "Pausar movimiento"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={pausa ? "M8 5l11 7-11 7z" : "M8 5v14M16 5v14"} />
              </svg>
            </button>

            <button type="button" onClick={() => mover(1)} aria-label="Pizza siguiente">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="acordeon">
          {productos.map((producto, i) => (
            <button
              type="button"
              key={producto.id_producto}
              className={i === abierto ? "panel abierto" : "panel"}
              aria-expanded={i === abierto}
              onClick={() => setAbierto(i)}
            >
              <span className="panel-foto">
                <img src={producto.imagen} alt="" className={producto.recorte} />
              </span>

              
              <span className="panel-nombre" aria-hidden="true">{producto.nombre}</span>

             
              <span className="panel-datos">
                <strong>{producto.nombre}</strong>
                <span>{producto.descripcion}</span>
              </span>
              <span className="panel-precio">{pesos.format(producto.precio)}</span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
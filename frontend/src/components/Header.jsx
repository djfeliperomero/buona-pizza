import "../css/header.css";


const enlaces = [
  { texto: "Inicio", ruta: "/" },
  { texto: "Catálogo", ruta: "/catalogo" },
  { texto: "Seguir pedido", ruta: "/seguir-pedido" },
];

const avisos = [
  "Regístrate y obtén un descuento",
  "Reparto gratis en la comuna de Coelemu por compras sobre $25.000",
];


const copias = [1, 2, 3, 4, 5, 6];

function Header() {
  
  const rutaActual = window.location.pathname;

 
  const cantidadCarrito = 0;

  return (
    <header>
      <div className="aviso">
        <div className="aviso-cinta">
          {copias.map((copia) => (
            // el lector de pantalla solo lee la primera copia
            <ul className="aviso-grupo" key={copia} aria-hidden={copia > 1}>
              {avisos.map((aviso) => (
                <li key={aviso}>{aviso}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="barra">
        <a href="/" className="barra-logo">
          <img src="/logo.png" alt="Buona Pizza, ir al inicio" />
        </a>

        <nav className="menu" aria-label="Menú principal">
          {enlaces.map((enlace) => (
            <a
              key={enlace.ruta}
              href={enlace.ruta}
              className={enlace.ruta === rutaActual ? "menu-enlace activo" : "menu-enlace"}
              aria-current={enlace.ruta === rutaActual ? "page" : undefined}
            >
              {enlace.texto}
            </a>
          ))}
        </nav>

        <div className="acciones">
          <a href="/ingresar" className="boton-cuenta" aria-label="Ingresar a mi cuenta">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
          </a>

          <a
            href="/carrito"
            className="boton-carrito"
            aria-label={`Ver carrito, ${cantidadCarrito} productos`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 3h3l2.5 12h11L21 7H6" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="17" cy="20" r="1.5" />
            </svg>
            <span>{cantidadCarrito}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
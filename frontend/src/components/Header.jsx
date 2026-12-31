import { Link, NavLink } from "react-router-dom";
import { LuShoppingCart, LuUser } from "react-icons/lu";
import "../css/header.css";

const enlaces = [
  { texto: "Inicio", ruta: "/" },
  { texto: "Catálogo", ruta: "/catalogo" },
  { texto: "Seguir pedido", ruta: "/seguir-pedido" },
];

const avisos = [
  "Regístrate y obtén un descuento",
  "Despacho a domicilio en la comuna de Coelemu",
];

const copias = [1, 2, 3, 4, 5, 6];

function Header({ cantidadCarrito }) {
  return (
    <header>
      <div className="aviso">
        <div className="aviso-cinta">
          {copias.map((copia) => (
            <ul className="aviso-grupo" key={copia} aria-hidden={copia > 1}>
              {avisos.map((aviso) => (
                <li key={aviso}>{aviso}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="barra">
        <Link to="/" className="barra-logo">
          <img src="/logo.png" alt="Buona Pizza, ir al inicio" />
        </Link>

        <nav className="menu" aria-label="Menú principal">
          {/* NavLink sabe en qué página estamos y marca el enlace activo */}
          {enlaces.map((enlace) => (
            <NavLink
              key={enlace.ruta}
              to={enlace.ruta}
              className={({ isActive }) => (isActive ? "menu-enlace activo" : "menu-enlace")}
            >
              {enlace.texto}
            </NavLink>
          ))}
        </nav>

        <div className="acciones">
          <NavLink to="/ingresar" className="boton-cuenta" aria-label="Ingresar a mi cuenta">
            <LuUser />
          </NavLink>

          <Link
            to="/carrito"
            className="boton-carrito"
            aria-label={`Ver carrito, ${cantidadCarrito} productos`}
          >
            <LuShoppingCart />
            <span key={cantidadCarrito} className="carrito-numero">{cantidadCarrito}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
import { LuMinus, LuPlus, LuTrash2 } from "react-icons/lu";
import { Link } from "react-router-dom";
import "../css/carrito.css";

const pesos = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  useGrouping: "always",
});

function Carrito({ carrito, cambiarCantidad, quitar }) {
  if (carrito.length === 0) {
    return (
      <div className="carrito">
        <h1>Carrito vacío</h1>
        <p className="carrito-vacio">Todavía no agregas productos.</p>
        <Link to="/catalogo" className="boton-borde">Ver catálogo</Link>
      </div>
    );
  }

  return (
    <div className="carrito">
      <h1>Carrito de compras</h1>

      <ul className="carrito-lista">
        {carrito.map((item) => (
          <li key={item.id_producto}>
            <div className="producto-foto">
              {item.imagen ? <img src={item.imagen} alt="" className={item.recorte} /> : <item.Icono />}
            </div>

            <div className="carrito-nombre">
              <h2>{item.nombre}</h2>
              <p>{pesos.format(item.precio)} cada uno</p>
            </div>

            <div className="cantidad">
              <button
                type="button"
                onClick={() => cambiarCantidad(item.id_producto, item.cantidad - 1)}
                disabled={item.cantidad === 1}
                aria-label={`Quitar uno de ${item.nombre}`}
              >
                <LuMinus />
              </button>
              <span>{item.cantidad}</span>
              <button
                type="button"
                onClick={() => cambiarCantidad(item.id_producto, item.cantidad + 1)}
                aria-label={`Sumar uno de ${item.nombre}`}
              >
                <LuPlus />
              </button>
            </div>

            <strong className="carrito-precio">{pesos.format(item.cantidad * item.precio)}</strong>

            <button
              type="button"
              className="basurero"
              onClick={() => quitar(item.id_producto)}
              aria-label={`Eliminar ${item.nombre}`}
            >
              <LuTrash2 />
            </button>
          </li>
        ))}
      </ul>

      <Resumen carrito={carrito}>
        <Link to="/pagar" className="boton-borde">Continuar con el pago</Link>
      </Resumen>
    </div>
  );
}


export function Resumen({ carrito, children }) {
  
  const total = carrito.reduce((suma, item) => suma + item.cantidad * item.precio, 0);

  return (
    <section className="resumen">
      <h2>Resumen</h2>

      <dl>
        {carrito.map((item) => (
          <div key={item.id_producto}>
            <dt>
              {item.cantidad} {item.nombre}
            </dt>
            <dd>{pesos.format(item.cantidad * item.precio)}</dd>
          </div>
        ))}
        <div>
          <dt>Despacho</dt>
          <dd>Incluido</dd>
        </div>
        <div className="resumen-total">
          <dt>Total</dt>
          <dd>{pesos.format(total)}</dd>
        </div>
      </dl>

      {children}
    </section>
  );
}

export default Carrito;
import { useState } from "react";
import "../css/seguir.css";

// orden de los estados por los que pasa un pedido
const pasos = [
  "Recibido",
  "En preparación",
  "Listo para despacho",
  "En camino",
  "Entregado",
];

// pedidos de ejemplo, después vendrán de la bd
const pedidos = [
  {
    id_pedido: 1,
    hora: "20:05",
    estado: "En camino",
    direccion: "Los Aromos 145, Coelemu",
    referencia: "Portón verde",
    repartidor: "Diego Fuentes",
    detalle: [
      { cantidad: 1, nombre: "Pepperoni", precio_unitario: 10490 },
      { cantidad: 1, nombre: "Coca-Cola 1.5 L", precio_unitario: 2490 },
    ],
  },
  {
    id_pedido: 2,
    hora: "20:12",
    estado: "Listo para despacho",
    direccion: "Los Boldos 220, Coelemu",
    referencia: "Casa de dos pisos",
    repartidor: "Sin asignar",
    detalle: [
      { cantidad: 2, nombre: "Margarita", precio_unitario: 9490 },
      { cantidad: 1, nombre: "Palitos de ajo", precio_unitario: 3490 },
    ],
  },
  {
    id_pedido: 3,
    hora: "20:18",
    estado: "En preparación",
    direccion: "Las Lilas 87, Coelemu",
    referencia: "Al lado del almacén",
    repartidor: "Sin asignar",
    detalle: [
      { cantidad: 1, nombre: "Pollo BBQ", precio_unitario: 11490 },
      { cantidad: 1, nombre: "Papas fritas", precio_unitario: 2990 },
    ],
  },
];

const pesos = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  useGrouping: "always",
});

function SeguirPedido() {
  const [numero, setNumero] = useState("");
  // parte mostrando el pedido 1 como ejemplo
  const [pedido, setPedido] = useState(pedidos[0]);
  const [error, setError] = useState("");

  function buscar(evento) {
   
    evento.preventDefault();

    const encontrado = pedidos.find((p) => p.id_pedido === Number(numero));

    if (encontrado) {
      setPedido(encontrado);
      setError("");
    } else {
      setPedido(null);
      setError(`No encontramos el pedido N.° ${numero}. Revisa el número e intenta de nuevo.`);
    }
  }

  return (
    <div className="seguir">
      <form className="buscador" onSubmit={buscar}>
        <label htmlFor="numero">Ingrese número de pedido</label>
        <input
          id="numero"
          type="text"
          inputMode="numeric"
          pattern="[0-9]+"
          title="Escribe solo números"
          placeholder="Ejemplo: 2"
          value={numero}
          onChange={(evento) => setNumero(evento.target.value)}
          required
        />
        <button type="submit">Buscar</button>
      </form>

      <div aria-live="polite">
        {error && <p className="seguir-error">{error}</p>}
        
        {pedido && <Pedido key={pedido.id_pedido} pedido={pedido} />}
      </div>
    </div>
  );
}

// muestra los datos del pedido encontrado
function Pedido({ pedido }) {
  const actual = pasos.indexOf(pedido.estado);

  // suma cantidad por precio de cada producto
  const total = pedido.detalle.reduce(
    (suma, item) => suma + item.cantidad * item.precio_unitario,
    0
  );

  return (
    <>
      <div className="pedido-titulo">
        <h1>Pedido N.° {pedido.id_pedido}</h1>
        <p>Realizado a las {pedido.hora}</p>
      </div>

      
      <div className="recorrido" style={{ "--paso": actual }}>
        <div className="recorrido-linea" />
        <img src="/pizza.png" alt="" className="recorrido-pizza" />

        <ol>
          {pasos.map((paso, i) => (
            <li
              key={paso}
              className={i < actual ? "listo" : i === actual ? "actual" : ""}
              aria-current={i === actual ? "step" : undefined}
            >
              <span className="circulo">
                {i < actual && (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                )}
              </span>
              <strong>{paso}</strong>
              <small>
                {i < actual ? "Completado" : i === actual ? "Estado actual" : "Pendiente"}
              </small>
            </li>
          ))}
        </ol>
      </div>

      <div className="pedido-datos">
        <section className="entrega">
          <h2>Entrega</h2>
          <dl>
            <div>
              <dt>Dirección</dt>
              <dd>{pedido.direccion}</dd>
            </div>
            <div>
              <dt>Referencia</dt>
              <dd>{pedido.referencia}</dd>
            </div>
            <div>
              <dt>Repartidor</dt>
              <dd>{pedido.repartidor}</dd>
            </div>
          </dl>
        </section>

        <section className="detalle">
          <h2>Detalle</h2>
          <dl>
            {pedido.detalle.map((item) => (
              <div key={item.nombre}>
                <dt>
                  {item.cantidad} {item.nombre}
                </dt>
                <dd>{pesos.format(item.cantidad * item.precio_unitario)}</dd>
              </div>
            ))}
            <div className="total">
              <dt>Total pagado</dt>
              <dd>{pesos.format(total)}</dd>
            </div>
          </dl>
        </section>
      </div>
    </>
  );
}

export default SeguirPedido;
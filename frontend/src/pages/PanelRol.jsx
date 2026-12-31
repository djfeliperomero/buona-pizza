import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LuBike,
  LuClipboardList,
  LuHistory,
  LuLogOut,
  LuMapPin,
  LuPackageCheck,
  LuPhone,
  LuPizza,
  LuStore,
  LuUser,
} from "react-icons/lu";
import { Campo } from "./Ingresar.jsx";
import "../css/panelrol.css";

// ejemplos para probar el panel, después vendrán de la base de datos
export const pedidosEjemplo = [
  {
    id_pedido: 1,
    id_usuario: 3,
    cliente: "Valentina Soto",
    telefono: "9 5555 0103",
    direccion_entrega: "Los Aromos 145, Coelemu",
    referencia: "Portón verde",
    fecha: "2026-12-15",
    estado: "Entregado",
    metodo: "Débito",
    id_repartidor: 2,
    detalle: [
      { cantidad: 1, nombre: "Pepperoni", precio_unitario: 10490 },
      { cantidad: 1, nombre: "Coca-Cola 1.5 L", precio_unitario: 2490 },
    ],
  },
  {
    id_pedido: 2,
    id_usuario: 3,
    cliente: "Valentina Soto",
    telefono: "9 5555 0103",
    direccion_entrega: "Los Aromos 145, Coelemu",
    referencia: "Portón verde",
    fecha: "2026-12-16",
    estado: "En camino",
    metodo: "Crédito",
    id_repartidor: 2,
    detalle: [{ cantidad: 1, nombre: "Hawaiana", precio_unitario: 10490 }],
  },
  {
    id_pedido: 3,
    id_usuario: 4,
    cliente: "Benjamín Muñoz",
    telefono: "9 5555 0104",
    direccion_entrega: "Los Boldos 220, Coelemu",
    referencia: "Casa de dos pisos",
    fecha: "2026-12-16",
    estado: "Recibido",
    metodo: "Débito",
    id_repartidor: null,
    detalle: [
      { cantidad: 2, nombre: "Margarita", precio_unitario: 9490 },
      { cantidad: 1, nombre: "Palitos de ajo", precio_unitario: 3490 },
    ],
  },
];

const productosEjemplo = [
  {
    id_producto: 1,
    categoria: "Pizzas",
    nombre: "Pepperoni",
    descripcion: "Salsa de tomate, mozzarella y pepperoni.",
    precio: 10490,
    disponible: true,
  },
  {
    id_producto: 2,
    categoria: "Acompañamientos",
    nombre: "Papas fritas",
    descripcion: "Porción de papas fritas.",
    precio: 2990,
    disponible: true,
  },
  {
    id_producto: 3,
    categoria: "Bebidas",
    nombre: "Coca-Cola 1.5 L",
    descripcion: "Botella de 1.5 litros.",
    precio: 2490,
    disponible: false,
  },
];

const repartidores = [{ id_usuario: 2, nombre: "Diego", apellido: "Fuentes" }];

// opciones del menú para cada rol
const menuAdministrador = [
  { nombre: "Pedidos", icono: <LuClipboardList /> },
  { nombre: "Catálogo", icono: <LuPizza /> },
  { nombre: "Repartos", icono: <LuBike /> },
  { nombre: "Historial", icono: <LuHistory /> },
];

const menuRepartidor = [
  { nombre: "Entregas", icono: <LuBike /> },
  { nombre: "Entregadas", icono: <LuPackageCheck /> },
  { nombre: "Mis datos", icono: <LuUser /> },
];

const menuCliente = [
  { nombre: "Mis pedidos", icono: <LuClipboardList /> },
  { nombre: "Mis datos", icono: <LuUser /> },
];

const estados = ["Recibido", "En preparación", "Listo para despacho", "En camino", "Entregado"];

// pasa un número a precio, por ejemplo 10490 a $10.490
function precio(numero) {
  return "$" + numero.toLocaleString("es-CL", { useGrouping: "always" });
}

// suma cantidad por precio de cada producto del pedido
function sumarTotal(pedido) {
  let total = 0;

  for (const item of pedido.detalle) {
    total = total + item.cantidad * item.precio_unitario;
  }

  return total;
}

// busca el nombre del repartidor con su id
function nombreRepartidor(id) {
  const repartidor = repartidores.find((r) => r.id_usuario === id);

  if (repartidor) {
    return repartidor.nombre + " " + repartidor.apellido;
  }
  return "Sin asignar";
}

/* ---------- pantalla principal ---------- */

function PanelRol({ usuario, salir, pedidos, setPedidos }) {
  // aquí se valida el rol para saber qué menú mostrar
  let menu = menuCliente;
  if (usuario.rol === "Administrador") {
    menu = menuAdministrador;
  }
  if (usuario.rol === "Repartidor") {
    menu = menuRepartidor;
  }

  const [seccion, setSeccion] = useState(menu[0].nombre);
  const [productos, setProductos] = useState(productosEjemplo);

  // número de la opción elegida, sirve para mover la pizza del menú
  const posicion = menu.findIndex((opcion) => opcion.nombre === seccion);

  // cada lista tiene solo los pedidos que le corresponden
  const pendientes = pedidos.filter((p) => p.estado !== "Entregado");
  const misPedidos = pedidos.filter((p) => p.id_usuario === usuario.id_usuario);
  const misRepartos = pedidos.filter((p) => p.id_repartidor === usuario.id_usuario);
  const porEntregar = misRepartos.filter((p) => p.estado !== "Entregado");
  const entregados = misRepartos.filter((p) => p.estado === "Entregado");

  // recorre los pedidos y cambia el estado solo del que tiene ese id
  function cambiarEstado(id, nuevoEstado) {
    const lista = pedidos.map((pedido) => {
      if (pedido.id_pedido === id) {
        return { ...pedido, estado: nuevoEstado };
      }
      return pedido;
    });
    setPedidos(lista);
  }

  function asignarRepartidor(id, idRepartidor) {
    const lista = pedidos.map((pedido) => {
      if (pedido.id_pedido === id) {
        return { ...pedido, id_repartidor: idRepartidor };
      }
      return pedido;
    });
    setPedidos(lista);
  }

  return (
    <div className="panel-usuario">
      <aside className="lateral">
        <Link to="/" className="lateral-logo">
          <img src="/logo.png" alt="Buona Pizza, ir a la tienda" />
        </Link>

        <nav className="lateral-menu">
          {/* la pizza rueda hasta la opción elegida */}
          <img
            src="/pizza.png"
            alt=""
            className="lateral-pizza"
            style={{ "--posicion": posicion }}
          />
          {menu.map((opcion) => (
            <button
              type="button"
              key={opcion.nombre}
              className={opcion.nombre === seccion ? "activo" : ""}
              onClick={() => setSeccion(opcion.nombre)}
            >
              {opcion.icono}
              {opcion.nombre}
            </button>
          ))}
        </nav>

        <div className="lateral-salir">
          <Link to="/">
            <LuStore />
            Ir a la tienda
          </Link>
          <button type="button" onClick={salir}>
            <LuLogOut />
            Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="panel-contenido">
        <div className="panel-titulo">
          <h1>{seccion}</h1>
          <p>
            <strong>Hola, {usuario.nombre}</strong>
            Rol: {usuario.rol}
          </p>
        </div>

        {/* key hace que la animación parta de nuevo en cada sección */}
        <div className="panel-seccion" key={seccion}>
          {/* administrador */}
          {seccion === "Pedidos" && (
            <Pedidos
              pedidos={pendientes}
              cambiarEstado={cambiarEstado}
              irARepartos={() => setSeccion("Repartos")}
            />
          )}
          {seccion === "Catálogo" && (
            <Productos productos={productos} setProductos={setProductos} />
          )}
          {seccion === "Repartos" && (
            <Repartos pedidos={pedidos} asignarRepartidor={asignarRepartidor} />
          )}
          {seccion === "Historial" && <Historial pedidos={pedidos} />}

          {/* repartidor */}
          {seccion === "Entregas" && (
            <Entregas pedidos={porEntregar} cambiarEstado={cambiarEstado} />
          )}
          {seccion === "Entregadas" && <ListaPedidos pedidos={entregados} />}

          {/* cliente */}
          {seccion === "Mis pedidos" && <ListaPedidos pedidos={misPedidos} />}

          {/* cliente y repartidor */}
          {seccion === "Mis datos" && <MisDatos usuario={usuario} />}
        </div>
      </div>
    </div>
  );
}

/* ---------- listas de pedidos ---------- */

// un pedido de la lista, children es lo que va en la última columna
function FilaPedido({ pedido, children }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <article>
      <div className="fila">
        <strong className="fila-numero">{pedido.id_pedido}</strong>
        <span className="fila-nombre">
          {pedido.cliente}
          <small>{pedido.fecha}</small>
        </span>
        <span className="fila-productos">
          {pedido.detalle.map((item) => (
            <span key={item.nombre}>
              {item.cantidad} {item.nombre}
            </span>
          ))}
        </span>
        <span className="estado">
          {/* el círculo se llena como una pizza según el estado */}
          <i style={{ "--parte": estados.indexOf(pedido.estado) + 1 }} />
          {pedido.estado}
        </span>
        <span className="fila-repartidor">{nombreRepartidor(pedido.id_repartidor)}</span>
        <span className="fila-accion">
          {children}
          <button type="button" className="boton-texto" onClick={() => setAbierto(!abierto)}>
            {abierto ? "Ocultar" : "Ver detalle"}
          </button>
        </span>
      </div>

      {abierto && (
        <dl className="detalle-pedido">
          <div>
            <dt>Dirección</dt>
            <dd>{pedido.direccion_entrega}</dd>
          </div>
          <div>
            <dt>Referencia</dt>
            <dd>{pedido.referencia}</dd>
          </div>
          <div>
            <dt>Teléfono</dt>
            <dd>{pedido.telefono}</dd>
          </div>
          <div>
            <dt>Pago</dt>
            <dd>{pedido.metodo}</dd>
          </div>
          <div>
            <dt>Total</dt>
            <dd>{precio(sumarTotal(pedido))}</dd>
          </div>
        </dl>
      )}
    </article>
  );
}

// títulos de las columnas
function Titulos({ ultima }) {
  return (
    <div className="fila fila-titulo">
      <span>N.°</span>
      <span>Cliente</span>
      <span>Productos</span>
      <span>Estado</span>
      <span>Repartidor</span>
      <span>{ultima}</span>
    </div>
  );
}

// lista solo para mirar, muestra el total de cada pedido
function ListaPedidos({ pedidos }) {
  if (pedidos.length === 0) {
    return <p className="vacio">No hay pedidos para mostrar.</p>;
  }

  return (
    <div className="tabla">
      <Titulos ultima="Total" />
      {pedidos.map((pedido) => (
        <FilaPedido key={pedido.id_pedido} pedido={pedido}>
          <strong>{precio(sumarTotal(pedido))}</strong>
        </FilaPedido>
      ))}
    </div>
  );
}

/* ---------- administrador ---------- */

function Pedidos({ pedidos, cambiarEstado, irARepartos }) {
  // devuelve el botón que corresponde según el estado del pedido
  function botonEstado(pedido) {
    if (pedido.estado === "Recibido") {
      return (
        <button
          type="button"
          className="boton-panel"
          onClick={() => cambiarEstado(pedido.id_pedido, "En preparación")}
        >
          Preparar
        </button>
      );
    }

    if (pedido.estado === "En preparación") {
      return (
        <button
          type="button"
          className="boton-panel"
          onClick={() => cambiarEstado(pedido.id_pedido, "Listo para despacho")}
        >
          Marcar listo
        </button>
      );
    }

    if (pedido.estado === "Listo para despacho" && pedido.id_repartidor === null) {
      return (
        <button type="button" className="boton-panel" onClick={irARepartos}>
          Asignar
        </button>
      );
    }

    return null;
  }

  if (pedidos.length === 0) {
    return <p className="vacio">No hay pedidos para mostrar.</p>;
  }

  return (
    <div className="tabla">
      <Titulos ultima="Acción" />
      {pedidos.map((pedido) => (
        <FilaPedido key={pedido.id_pedido} pedido={pedido}>
          {botonEstado(pedido)}
        </FilaPedido>
      ))}
    </div>
  );
}

function Productos({ productos, setProductos }) {
  // producto que se está editando, null si el formulario está cerrado
  const [editando, setEditando] = useState(null);

  function cambiarDisponible(id) {
    const lista = productos.map((producto) => {
      if (producto.id_producto === id) {
        return { ...producto, disponible: !producto.disponible };
      }
      return producto;
    });
    setProductos(lista);
  }

  function guardar(evento) {
    evento.preventDefault();
    // lee todos los campos del formulario
    const datos = new FormData(evento.target);

    const nuevo = {
      id_producto: editando.id_producto,
      nombre: datos.get("nombre"),
      categoria: datos.get("categoria"),
      descripcion: datos.get("descripcion"),
      precio: Number(datos.get("precio")),
      disponible: editando.disponible,
    };

    if (editando.id_producto) {
      // ya existe, se reemplaza en la lista
      const lista = productos.map((producto) => {
        if (producto.id_producto === nuevo.id_producto) {
          return nuevo;
        }
        return producto;
      });
      setProductos(lista);
    } else {
      // es nuevo, se agrega al final
      nuevo.id_producto = productos.length + 1;
      setProductos([...productos, nuevo]);
    }

    setEditando(null);
  }

  if (editando) {
    return (
      <form className="formulario-panel" onSubmit={guardar}>
        <h2>{editando.id_producto ? "Editar producto" : "Nuevo producto"}</h2>

        <Campo nombre="nombre" texto="Nombre" defaultValue={editando.nombre} />
        <div className="campo mitad">
          <label htmlFor="categoria">Categoría</label>
          <select id="categoria" name="categoria" defaultValue={editando.categoria}>
            <option>Pizzas</option>
            <option>Acompañamientos</option>
            <option>Bebidas</option>
          </select>
        </div>
        <Campo
          nombre="precio"
          texto="Precio"
          type="number"
          min="1"
          defaultValue={editando.precio}
          mitad
        />
        <Campo nombre="descripcion" texto="Descripción" defaultValue={editando.descripcion} />

        <div className="formulario-botones">
          <button type="submit" className="boton-panel">Guardar</button>
          <button type="button" className="boton-texto" onClick={() => setEditando(null)}>
            Cancelar
          </button>
        </div>
      </form>
    );
  }

  return (
    <div>
      <button
        type="button"
        className="boton-panel"
        onClick={() => setEditando({ disponible: true })}
      >
        Agregar producto
      </button>

      <ul className="lista-productos">
        {productos.map((producto) => (
          <li key={producto.id_producto}>
            <div>
              <h2>{producto.nombre}</h2>
              <p>{producto.descripcion}</p>
            </div>
            <span>{producto.categoria}</span>
            <strong className="lista-precio">{precio(producto.precio)}</strong>
            <label className="interruptor">
              <input
                type="checkbox"
                checked={producto.disponible}
                onChange={() => cambiarDisponible(producto.id_producto)}
              />
              {producto.disponible ? "Disponible" : "No disponible"}
            </label>
            <button type="button" className="boton-panel" onClick={() => setEditando(producto)}>
              Editar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Repartos({ pedidos, asignarRepartidor }) {
  const listos = pedidos.filter((pedido) => pedido.estado === "Listo para despacho");

  // el valor del select llega como texto, por eso se pasa a número
  function elegir(evento, pedido) {
    if (evento.target.value === "") {
      asignarRepartidor(pedido.id_pedido, null);
    } else {
      asignarRepartidor(pedido.id_pedido, Number(evento.target.value));
    }
  }

  if (listos.length === 0) {
    return <p className="vacio">No hay pedidos listos para despacho.</p>;
  }

  return (
    <ul className="lista-repartos">
      {listos.map((pedido) => (
        <li key={pedido.id_pedido}>
          <strong className="fila-numero">{pedido.id_pedido}</strong>
          <div>
            <h2>{pedido.direccion_entrega}</h2>
            <p>{pedido.referencia}</p>
          </div>
          <label className="campo">
            Repartidor
            <select
              value={pedido.id_repartidor || ""}
              onChange={(evento) => elegir(evento, pedido)}
            >
              <option value="">Sin asignar</option>
              {repartidores.map((repartidor) => (
                <option key={repartidor.id_usuario} value={repartidor.id_usuario}>
                  {repartidor.nombre} {repartidor.apellido}
                </option>
              ))}
            </select>
          </label>
        </li>
      ))}
    </ul>
  );
}

function Historial({ pedidos }) {
  const [desde, setDesde] = useState("2026-12-15");
  const [hasta, setHasta] = useState("2026-12-16");

  // pedidos que están entre las dos fechas
  const encontrados = pedidos.filter((p) => p.fecha >= desde && p.fecha <= hasta);

  let ventas = 0;
  let entregas = 0;

  for (const pedido of encontrados) {
    ventas = ventas + sumarTotal(pedido);

    if (pedido.estado === "Entregado") {
      entregas = entregas + 1;
    }
  }

  return (
    <div>
      <div className="buscar-fechas">
        <Campo
          nombre="desde"
          texto="Desde"
          type="date"
          value={desde}
          onChange={(evento) => setDesde(evento.target.value)}
        />
        <Campo
          nombre="hasta"
          texto="Hasta"
          type="date"
          value={hasta}
          onChange={(evento) => setHasta(evento.target.value)}
        />
      </div>

      <dl className="cifras">
        <div>
          <dt>Pedidos</dt>
          <dd>{encontrados.length}</dd>
        </div>
        <div>
          <dt>Ventas</dt>
          <dd>{precio(ventas)}</dd>
        </div>
        <div>
          <dt>Entregas</dt>
          <dd>{entregas}</dd>
        </div>
      </dl>

      <ListaPedidos pedidos={encontrados} />
    </div>
  );
}

/* ---------- repartidor ---------- */

function Entregas({ pedidos, cambiarEstado }) {
  if (pedidos.length === 0) {
    return <p className="vacio">No tienes entregas pendientes.</p>;
  }

  return (
    <div className="entregas">
      {pedidos.map((pedido) => (
        <article
          key={pedido.id_pedido}
          className={
            pedido.estado === "En camino" ? "entrega-tarjeta en-camino" : "entrega-tarjeta"
          }
        >
          <p>
            Pedido N.° {pedido.id_pedido}: {pedido.estado}
          </p>
          <h2>{pedido.direccion_entrega}</h2>
          <p className="entrega-referencia">{pedido.referencia}</p>
          <p>{pedido.cliente}</p>

          <div className="entrega-enlaces">
            <a href={"tel:" + pedido.telefono}>
              <LuPhone />
              {pedido.telefono}
            </a>
            <a
              href={"https://www.google.com/maps/search/" + pedido.direccion_entrega}
              target="_blank"
              rel="noreferrer"
            >
              <LuMapPin />
              Ver en el mapa
            </a>
          </div>

          {pedido.estado === "En camino" ? (
            <button
              type="button"
              className="boton-borde"
              onClick={() => cambiarEstado(pedido.id_pedido, "Entregado")}
            >
              Marcar entregado
            </button>
          ) : (
            <button
              type="button"
              className="boton-borde"
              onClick={() => cambiarEstado(pedido.id_pedido, "En camino")}
            >
              Marcar retirado
            </button>
          )}
        </article>
      ))}
    </div>
  );
}

/* ---------- cliente y repartidor ---------- */

function MisDatos({ usuario }) {
  const [mensaje, setMensaje] = useState("");

  function guardar(evento) {
    evento.preventDefault();
    setMensaje("Tus datos están completos. Falta conectar con el servidor.");
  }

  return (
    <form className="formulario-panel" onSubmit={guardar}>
      <Campo nombre="nombre" texto="Nombre" defaultValue={usuario.nombre} mitad />
      <Campo nombre="apellido" texto="Apellido" defaultValue={usuario.apellido} mitad />
      <Campo nombre="email" texto="Correo" type="email" defaultValue={usuario.email} />
      <Campo nombre="telefono" texto="Teléfono" type="tel" defaultValue={usuario.telefono} />

      {/* la dirección es solo del cliente */}
      {usuario.rol === "Cliente" && (
        <>
          <Campo nombre="direccion" texto="Dirección" defaultValue={usuario.direccion} mitad />
          <Campo nombre="comuna" texto="Comuna" defaultValue={usuario.comuna} mitad />
        </>
      )}

      <div className="formulario-botones">
        <button type="submit" className="boton-panel">Guardar</button>
        <p role="status">{mensaje}</p>
      </div>
    </form>
  );
}

export default PanelRol;
import { useState } from "react";
import "../css/ingresar.css";

// cuentas de prueba, una por cada rol
const cuentas = [
  {
    id_usuario: 1,
    rol: "Administrador",
    nombre: "Marco",
    email: "admin@ejemplo.cl",
    password: "prueba123",
  },
  {
    id_usuario: 2,
    rol: "Repartidor",
    nombre: "Diego",
    apellido: "Fuentes",
    email: "repartidor@ejemplo.cl",
    password: "prueba123",
    telefono: "9 5555 0102",
  },
  {
    id_usuario: 3,
    rol: "Cliente",
    nombre: "Valentina",
    apellido: "Soto",
    email: "cliente@ejemplo.cl",
    password: "prueba123",
    telefono: "9 5555 0103",
    direccion: "Los Aromos 145",
    comuna: "Coelemu",
  },
];

// textos de la tarjeta de bienvenida
const bienvenida = {
  entrar: {
    titulo: "¡Hola de nuevo!",
    texto: "Entra a tu cuenta para pedir y revisar tus pedidos.",
  },
  crear: {
    titulo: "¡Bienvenido!",
    texto: "Regístrate y obtén un descuento.",
  },
  recuperar: {
    titulo: "Tranquilo",
    texto: "Te ayudamos a crear una contraseña nueva.",
  },
};

function Ingresar({ setUsuario }) {
  
  const [modo, setModo] = useState("entrar");
  const [verClave, setVerClave] = useState(false);
  const [mensaje, setMensaje] = useState("");

  function cambiarModo(nuevo) {
    setModo(nuevo);
    setVerClave(false);
    setMensaje("");
  }

  // busca la cuenta, después esto lo revisará el servidor
  function entrar(datos) {
    const email = datos.get("email");
    const password = datos.get("password");
    const cuenta = cuentas.find((c) => c.email === email && c.password === password);

    if (cuenta) {
      setUsuario(cuenta);
    } else {
      setMensaje("El correo o la contraseña no son correctos.");
    }
  }

  function enviar(evento) {
    evento.preventDefault();

    if (modo === "crear") {
      cambiarModo("entrar");
      setMensaje("Tu cuenta fue creada. Ahora inicia sesión.");
    } else if (modo === "recuperar") {
      setMensaje("Si el correo está registrado, te llegará un enlace para cambiar la contraseña.");
    } else {
      entrar(new FormData(evento.target));
    }
  }

  return (
    <section className="ingresar">
      <img src="/pizza.png" alt="" className="ingresar-pizza" />

      {/* tarjeta inclinada con el mensaje de bienvenida */}
      <div className={`bienvenida ${modo}`}>
        <img src="/logo.png" alt="" />
        <h1>{bienvenida[modo].titulo}</h1>
        <p>{bienvenida[modo].texto}</p>
      </div>

      <div className="formulario">
        <div className="pestanas">
          <button
            type="button"
            className={modo === "crear" ? "" : "activo"}
            aria-pressed={modo !== "crear"}
            onClick={() => cambiarModo("entrar")}
          >
            Inicia sesión
          </button>
          <button
            type="button"
            className={modo === "crear" ? "activo" : ""}
            aria-pressed={modo === "crear"}
            onClick={() => cambiarModo("crear")}
          >
            Crear cuenta
          </button>
        </div>

        {/* key limpia los campos al cambiar de formulario */}
        <form key={modo} onSubmit={enviar}>
          {modo === "crear" && (
            <>
              <Campo nombre="nombre" texto="Nombre" autoComplete="given-name" mitad />
              <Campo nombre="apellido" texto="Apellido" autoComplete="family-name" mitad />
            </>
          )}

          <Campo nombre="email" texto="Correo" type="email" autoComplete="email" />

          {modo === "crear" && (
            <>
              <Campo
                nombre="telefono"
                texto="Teléfono"
                type="tel"
                autoComplete="tel"
                placeholder="9 1234 5678"
                mitad
              />
              <Campo nombre="comuna" texto="Comuna" defaultValue="Coelemu" mitad />
              <Campo
                nombre="direccion"
                texto="Dirección"
                autoComplete="street-address"
                placeholder="Calle y número"
              />
            </>
          )}

          {modo !== "recuperar" && (
            <div className="campo-clave">
              <Campo
                nombre="password"
                texto="Contraseña"
                type={verClave ? "text" : "password"}
                autoComplete={modo === "crear" ? "new-password" : "current-password"}
                placeholder={modo === "crear" ? "Mínimo 8 caracteres" : undefined}
                minLength={modo === "crear" ? 8 : undefined}
              />
              <button type="button" className="ver-clave" onClick={() => setVerClave(!verClave)}>
                {verClave ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          )}

          {modo === "entrar" && (
            <button type="button" className="olvido" onClick={() => cambiarModo("recuperar")}>
              ¿Olvidaste tu contraseña?
            </button>
          )}

          {modo === "crear" && (
            <p className="aviso-datos">Usamos tus datos solo para preparar y entregar tus pedidos.</p>
          )}

          <button type="submit" className="boton-enviar">
            {modo === "entrar" && "Entrar"}
            {modo === "crear" && "Crear cuenta"}
            {modo === "recuperar" && "Enviar enlace"}
          </button>
        </form>

        <p className="mensaje" role="status">{mensaje}</p>
      </div>
    </section>
  );
}


export function Campo({ nombre, texto, mitad, ...resto }) {
  return (
    <div className={mitad ? "campo mitad" : "campo"}>
      <label htmlFor={nombre}>{texto}</label>
      <input id={nombre} name={nombre} required {...resto} />
    </div>
  );
}

export default Ingresar;
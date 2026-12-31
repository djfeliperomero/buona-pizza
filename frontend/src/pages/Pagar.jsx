import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Resumen } from "./Carrito.jsx";
import { Campo } from "./Ingresar.jsx";
import "../css/pagar.css";

function Pagar({ carrito, vaciar }) {
  // paso puede ser: formulario, pasarela, rechazado o aprobado
  const [paso, setPaso] = useState("formulario");
  const [direccion, setDireccion] = useState("");
  const [correo, setCorreo] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    setPaso("pasarela");
  }

  function aprobar() {
    setPaso("aprobado");
    vaciar();
    window.scrollTo(0, 0);
  }

  if (paso === "aprobado") {
    return (
      <section className="recibido">
        <h1>¡Pedido recibido!</h1>
        <p>
          Lo llevaremos a {direccion}. Te enviaremos la confirmación a {correo}.
        </p>
        <Link to="/seguir-pedido" className="boton-borde">Seguir pedido</Link>
        <img src="/pizza.png" alt="" />
      </section>
    );
  }

  // sin productos no hay nada que pagar
  if (carrito.length === 0) {
    return <Navigate to="/carrito" />;
  }

  return (
    <form className="pagar" onSubmit={enviar}>
      <h1>Confirmar y pagar</h1>

      <div className="pagar-datos">
        <section className="despacho">
          <h2>Datos de despacho</h2>
          <p className="ya-tengo-cuenta">
            ¿Ya tienes cuenta? <Link to="/ingresar">Inicia sesión</Link>
          </p>

          <Campo nombre="nombre" texto="Nombre" autoComplete="given-name" mitad />
          <Campo nombre="apellido" texto="Apellido" autoComplete="family-name" mitad />
          <Campo
            nombre="email"
            texto="Correo"
            type="email"
            autoComplete="email"
            value={correo}
            onChange={(evento) => setCorreo(evento.target.value)}
          />
          <p className="ayuda">
            Si después creas una cuenta con este correo, tus pedidos aparecerán en ella.
          </p>
          <Campo
            nombre="telefono"
            texto="Número de teléfono"
            type="tel"
            autoComplete="tel"
            placeholder="9 1234 5678"
          />
          <Campo
            nombre="direccion"
            texto="Dirección"
            autoComplete="street-address"
            placeholder="Calle y número"
            value={direccion}
            onChange={(evento) => setDireccion(evento.target.value)}
          />
          <Campo
            nombre="referencia"
            texto="Referencia (opcional)"
            placeholder="Ejemplo: portón verde"
            required={false}
          />
        </section>

        <fieldset className="medio-pago">
          <legend>Medio de pago</legend>
          <label>
            <input type="radio" name="metodo" value="Débito" defaultChecked />
            Débito
          </label>
          <label>
            <input type="radio" name="metodo" value="Crédito" />
            Crédito
          </label>
          <p>El pago se realiza en la pasarela de pago. Aquí no se piden los datos de tu tarjeta.</p>
        </fieldset>
      </div>

      <Resumen carrito={carrito}>
        {paso === "rechazado" && (
          <p className="pago-rechazado" role="alert">
            El pago fue rechazado y no se hizo ningún cobro. Intenta nuevamente.
          </p>
        )}

        {paso === "pasarela" ? (
          // simula la pasarela, después se cambia por la real
          <div className="simulacion" role="status">
            <p>Aquí se abrirá la pasarela de pago. Por ahora elige un resultado de prueba:</p>
            <button type="button" className="boton-borde" onClick={aprobar}>
              Pago aprobado
            </button>
            <button type="button" className="boton-borde" onClick={() => setPaso("rechazado")}>
              Pago rechazado
            </button>
          </div>
        ) : (
          <button type="submit" className="boton-borde">Continuar con el pago</button>
        )}
      </Resumen>
    </form>
  );
}

export default Pagar;
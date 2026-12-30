import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import "../css/footer.css";


const redes = [
  { nombre: "Instagram", Icono: FaInstagram, url: "" },
  { nombre: "WhatsApp", Icono: FaWhatsapp, url: "" },
  { nombre: "Facebook", Icono: FaFacebookF, url: "" },
];

// dirección del local
const direccion = "Antonio Matta 310, Coelemu";
const lugar = `${direccion}, Ñuble, Chile`;

function Footer() {
  return (
    <footer className="pie">
      <div className="pie-info">
        <img src="/logo.png" alt="" className="pie-logo" />
        <h2>Buona Pizza</h2>
        <p>Pizzería artesanal con despacho a domicilio.</p>
        <p className="pie-direccion">{direccion}</p>

        <ul className="pie-redes">
          {redes.map(({ nombre, Icono, url }) => (
            <li key={nombre}>
              
              {url ? (
                <a href={url} target="_blank" rel="noreferrer" aria-label={nombre}>
                  <Icono aria-hidden="true" />
                </a>
              ) : (
                <span role="img" aria-label={nombre}>
                  <Icono aria-hidden="true" />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* mapa de Google */}
      <iframe
        className="pie-mapa"
        title={`Mapa de ${lugar}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(lugar)}&z=17&output=embed`}
        loading="lazy"
        allowFullScreen
      />
    </footer>
  );
}

export default Footer;
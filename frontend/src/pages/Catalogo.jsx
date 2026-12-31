import { useState } from "react";
import { GiFrenchFries, GiFullPizza, GiSlicedBread, GiSodaCan } from "react-icons/gi";
import "../css/catalogo.css";

const categorias = ["Pizzas", "Acompañamientos", "Bebidas"];


const productos = [
  {
    id_producto: 1,
    categoria: "Pizzas",
    nombre: "Pepperoni",
    descripcion: "Salsa de tomate, mozzarella y pepperoni.",
    precio: 10490,
    imagen: "/pizza.png",
    recorte: "trozo-pepperoni",
  },
  {
    id_producto: 2,
    categoria: "Pizzas",
    nombre: "Margarita",
    descripcion: "Salsa de tomate, mozzarella y albahaca.",
    precio: 9490,
    imagen: "/pizza.png",
    recorte: "trozo-margarita",
  },
  {
    id_producto: 3,
    categoria: "Pizzas",
    nombre: "Hawaiana",
    descripcion: "Salsa de tomate, mozzarella, jamón y piña.",
    precio: 10490,
    imagen: "/pizza.png",
    recorte: "trozo-hawaiana",
  },
  {
    id_producto: 4,
    categoria: "Pizzas",
    nombre: "Pollo BBQ",
    descripcion: "Salsa barbecue, mozzarella, pollo y cebolla morada.",
    precio: 11490,
    Icono: GiFullPizza,
  },
  {
    id_producto: 5,
    categoria: "Pizzas",
    nombre: "Vegetariana",
    descripcion: "Salsa de tomate, mozzarella, pimentón, champiñón y aceituna.",
    precio: 10490,
    Icono: GiFullPizza,
  },
  {
    id_producto: 6,
    categoria: "Acompañamientos",
    nombre: "Palitos de ajo",
    descripcion: "Palitos de masa horneados con ajo.",
    precio: 3490,
    Icono: GiSlicedBread,
  },
  {
    id_producto: 7,
    categoria: "Acompañamientos",
    nombre: "Papas fritas",
    descripcion: "Porción de papas fritas.",
    precio: 2990,
    Icono: GiFrenchFries,
  },
  {
    id_producto: 8,
    categoria: "Bebidas",
    nombre: "Coca-Cola 1.5 L",
    descripcion: "Botella de 1.5 litros.",
    precio: 2490,
    Icono: GiSodaCan,
  },
];

const pesos = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  useGrouping: "always",
});

function Catalogo({ agregar }) {
  const [filtro, setFiltro] = useState("Todo");
  
  const [agregado, setAgregado] = useState(null);

  const visibles = filtro === "Todo" ? categorias : [filtro];

  function alAgregar(producto) {
    agregar(producto);
    setAgregado(producto.id_producto);
    setTimeout(() => setAgregado(null), 1200);
  }

  return (
    <div className="catalogo">
      <div className="catalogo-titulo">
        <h1>Catálogo</h1>

        <div className="filtros" role="group" aria-label="Filtrar por categoría">
          {["Todo", ...categorias].map((nombre) => (
            <button
              type="button"
              key={nombre}
              className={nombre === filtro ? "filtro activo" : "filtro"}
              aria-pressed={nombre === filtro}
              onClick={() => setFiltro(nombre)}
            >
              {nombre}
            </button>
          ))}
        </div>
      </div>

      {visibles.map((categoria) => (
        <section key={categoria} className="categoria">
          <h2>{categoria}</h2>

          <div className="productos">
            {productos
              .filter((producto) => producto.categoria === categoria)
              .map((producto) => (
                <article key={producto.id_producto} className="producto">
                  <div className="producto-foto">
                    {producto.imagen ? (
                      <img src={producto.imagen} alt="" className={producto.recorte} />
                    ) : (
                      <producto.Icono aria-hidden="true" />
                    )}
                  </div>

                  <div className="producto-datos">
                    <h3>{producto.nombre}</h3>
                    <p>{producto.descripcion}</p>
                  </div>

                  <div className="producto-compra">
                    <span className="producto-precio">{pesos.format(producto.precio)}</span>
                    <button
                      type="button"
                      onClick={() => alAgregar(producto)}
                      aria-label={`Agregar ${producto.nombre}`}
                    >
                      {agregado === producto.id_producto ? "Agregado" : "Agregar"}
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Catalogo;
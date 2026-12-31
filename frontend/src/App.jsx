import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Catalogo from "./pages/Catalogo.jsx";
import SeguirPedido from "./pages/SeguirPedido.jsx";
import Ingresar from "./pages/Ingresar.jsx";
import Carrito from "./pages/Carrito.jsx";
import Pagar from "./pages/Pagar.jsx";
import PanelRol, { pedidosEjemplo } from "./pages/PanelRol.jsx";

function App() {
  
  const [carrito, setCarrito] = useState([]);
  
  const [usuario, setUsuario] = useState(null);
  const [pedidos, setPedidos] = useState(pedidosEjemplo);
  const { pathname } = useLocation();

  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

 
  function agregar(producto) {
    const existe = carrito.find((item) => item.id_producto === producto.id_producto);

    if (existe) {
      cambiarCantidad(producto.id_producto, existe.cantidad + 1);
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  }

  function cambiarCantidad(id, cantidad) {
    const lista = carrito.map((item) => {
      if (item.id_producto === id) {
        return { ...item, cantidad: cantidad };
      }
      return item;
    });
    setCarrito(lista);
  }

  function quitar(id) {
    setCarrito(carrito.filter((item) => item.id_producto !== id));
  }

 
  let cantidadCarrito = 0;
  for (const item of carrito) {
    cantidadCarrito = cantidadCarrito + item.cantidad;
  }

  
  if (pathname === "/panel") {
    // sin iniciar sesión vuelve al ingreso
    if (!usuario) {
      return <Navigate to="/ingresar" />;
    }

    return (
      <PanelRol
        usuario={usuario}
        salir={() => setUsuario(null)}
        pedidos={pedidos}
        setPedidos={setPedidos}
      />
    );
  }

  return (
    <>
      <Header cantidadCarrito={cantidadCarrito} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo agregar={agregar} />} />
          <Route path="/seguir-pedido" element={<SeguirPedido />} />
          
          <Route
            path="/ingresar"
            element={usuario ? <Navigate to="/panel" /> : <Ingresar setUsuario={setUsuario} />}
          />
          <Route
            path="/carrito"
            element={<Carrito carrito={carrito} cambiarCantidad={cambiarCantidad} quitar={quitar} />}
          />
          <Route
            path="/pagar"
            element={<Pagar carrito={carrito} vaciar={() => setCarrito([])} />}
          />
         
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
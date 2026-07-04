import { useState } from "react";
import "./App.css";

import { UsuarioProvider } from "./context/UsuarioContext";
import { CarritoProvider } from "./context/CarritoContext";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [pagina, setPagina] = useState("home");

  return (
    <UsuarioProvider>
      <CarritoProvider>
        <div className="app-ecommerce">
          <Navbar pagina={pagina} setPagina={setPagina} />
          <main className="content-ecommerce">
            {pagina === "home" && <Home />}
            {pagina === "productos" && <ProductList />}
            {pagina === "carrito" && <Cart />}
          </main>
        </div>
      </CarritoProvider>
    </UsuarioProvider>
  );
}

export default App;
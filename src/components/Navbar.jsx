import { useUsuario } from "../context/UsuarioContext";
import { useCarrito } from "../context/CarritoContext";

function Navbar({ pagina, setPagina }) {
  const { usuario, cerrarSesion } = useUsuario();
  const { carrito } = useCarrito();

  return (
    <nav className="navbar">
      <div className="navbar-brand">🛒 MiTienda</div>

      <div className="navbar-links">
        <button
          className={pagina === "home" ? "nav-link active" : "nav-link"}
          onClick={() => setPagina("home")}
        >
          Home
        </button>
        <button
          className={pagina === "productos" ? "nav-link active" : "nav-link"}
          onClick={() => setPagina("productos")}
        >
          Productos
        </button>
        <button
          className={pagina === "carrito" ? "nav-link active" : "nav-link"}
          onClick={() => setPagina("carrito")}
        >
          Carrito ({carrito.length})
        </button>
      </div>

      <div className="navbar-usuario">
        {usuario ? (
          <>
            <span>Hola, {usuario}</span>
            <button onClick={cerrarSesion}>Cerrar sesión</button>
          </>
        ) : (
          <span className="hint">Sin sesión</span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
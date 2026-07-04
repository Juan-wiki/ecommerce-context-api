import { useState } from "react";
import { useUsuario } from "../context/UsuarioContext";

function Home() {
  const { usuario, iniciarSesion } = useUsuario();
  const [nombre, setNombre] = useState("");

  const manejarLogin = (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    iniciarSesion(nombre);
    setNombre("");
  };

  return (
    <div className="card">
      <h2>Bienvenido a MiTienda</h2>
      <p className="hint">
        Inicia sesión para simular un usuario logueado (esto queda guardado
        en el UsuarioContext, disponible en toda la app).
      </p>

      {usuario ? (
        <p>
          ✅ Sesión iniciada como <strong>{usuario}</strong>. Ve a la pestaña{" "}
          <strong>Productos</strong> para agregar cosas al carrito.
        </p>
      ) : (
        <form onSubmit={manejarLogin} className="row">
          <input
            type="text"
            placeholder="Tu nombre..."
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <button type="submit">Iniciar sesión</button>
        </form>
      )}
    </div>
  );
}

export default Home;
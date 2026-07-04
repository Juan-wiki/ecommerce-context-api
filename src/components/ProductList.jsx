import productos from "../data/productos";
import ProductCard from "./ProductCard";
import { useUsuario } from "../context/UsuarioContext";

function ProductList() {
  const { usuario } = useUsuario();

  return (
    <div className="card">
      <h2>Productos</h2>
      {!usuario && (
        <p className="hint">
          ⚠️ No has iniciado sesión, pero igual puedes agregar productos al
          carrito (el login es solo informativo en este ejemplo).
        </p>
      )}
      <div className="grid">
        {productos.map((producto) => (
          <ProductCard key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
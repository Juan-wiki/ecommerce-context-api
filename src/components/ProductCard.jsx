import { useCarrito } from "../context/CarritoContext";

function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCarrito();

  return (
    <div className="tarjeta-mini">
      <img src={producto.imagen} alt={producto.nombre} />
      <h4>{producto.nombre}</h4>
      <p>${producto.precio}</p>
      <button onClick={() => agregarAlCarrito(producto)}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ProductCard;
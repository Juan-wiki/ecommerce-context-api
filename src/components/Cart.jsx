import { useCarrito } from "../context/CarritoContext";

function Cart() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, total } = useCarrito();

  return (
    <div className="card">
      <h2>Tu carrito</h2>

      {carrito.length === 0 ? (
        <p className="hint">El carrito está vacío.</p>
      ) : (
        <>
          <ul className="todo-list">
            {carrito.map((item, index) => (
              <li key={index}>
                <span>
                  {item.nombre} — ${item.precio}
                </span>
                <button onClick={() => eliminarDelCarrito(index)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          <h3>Total: ${total}</h3>
          <button onClick={vaciarCarrito}>Vaciar carrito</button>
        </>
      )}
    </div>
  );
}

export default Cart;
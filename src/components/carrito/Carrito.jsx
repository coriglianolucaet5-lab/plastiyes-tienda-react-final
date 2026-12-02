import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function Carrito() {
const { cartItems, removeFromCart, clearCart, totalPrice } = useCart();

if (cartItems.length === 0) {
return (
    <section className="carrito-vacio">
    <h2>Tu carrito está vacío</h2>
    <p>Explorá el catálogo y agregá tus bolsas.</p>
    <Link to="/productos" className="btn-principal btn-link">
        Ver productos
    </Link>
    </section>
);
}

return (
<section>
    <h2 className="titulo-seccion">Tu Carrito</h2>
    <div className="carrito-lista">
    {cartItems.map((item) => (
        <div key={item.id} className="carrito-item">
        <img src={item.imagen} alt={item.nombre} />
        <div className="carrito-item-info">
            <h3>{item.nombre}</h3>
            <p>Cantidad: {item.quantity}</p>
            <p className="item-precio">${item.precio * item.quantity}</p>
        </div>
        <button
            className="btn-eliminar"
            onClick={() => removeFromCart(item.id)}
        >
            Eliminar
        </button>
        </div>
    ))}
    </div>
    <div className="carrito-resumen">
    <p className="carrito-total">Total: ${totalPrice}</p>
    <button className="btn-vaciar" onClick={clearCart}>
        Vaciar carrito
    </button>
    </div>
</section>
);
}

export default Carrito;
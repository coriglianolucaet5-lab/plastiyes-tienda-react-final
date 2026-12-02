import { useState } from 'react';
import { useCart } from '../../context/CartContext';

function Item({ producto }) {
const { addToCart } = useCart();
const [agregado, setAgregado] = useState(false);

const handleAgregar = () => {
addToCart(producto);
setAgregado(true);
setTimeout(() => setAgregado(false), 1500);
};

return (
<article className="item-card">
    <div className="item-img-wrapper">
    <img src={producto.imagen} alt={producto.nombre} />
    {producto.oferta && <span className="badge-oferta">Oferta</span>}
    </div>
    <div className="item-info">
    <h3>{producto.nombre}</h3>
    <p className="item-precio">${producto.precio}</p>
    <p className="item-stock">Stock: {producto.stock}</p>
    <button
        className={`btn-agregar ${agregado ? 'btn-agregado' : ''}`}
        onClick={handleAgregar}
    >
        {agregado ? '✓ Agregado' : 'Agregar al Carrito'}
    </button>
    </div>
</article>
);
}

export default Item;
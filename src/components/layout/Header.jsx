import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

function Header() {
const { currentUser, logout } = useAuth();
const { totalItems } = useCart();

return (
<header>
    <Link to="/">
    <h1>Plastiyes.</h1>
    </Link>
    <nav>
    <Link to="/productos">Catálogo</Link>
    <Link to="/nosotros">Equipo</Link>
    <Link to="/carrito">
        Carrito de Bolsas ({totalItems})
        </Link>
    
    {currentUser ? (
        <>
        <Link to="/admin">Gestión</Link>
        <button onClick={logout}>Salir</button>
        </>
    ) : (
        <Link to="/login">Ingresar</Link>
    )}
    </nav>
</header>
);
}

export default Header;
import { Link } from 'react-router-dom';

function Footer() {
return (
<footer>
    <div>
    <h3>Plastiyes Tienda</h3>
    <p style={{ maxWidth: '300px', fontSize: '0.9rem', opacity: 0.8 }}>
        Soluciones de embalaje sustentable para consorcios y empresas. 
        Calidad garantizada desde 2024.
    </p>
    </div>
    
    <div>
    <h3>Navegación</h3>
    <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/nosotros">Nosotros</Link></li>
    </ul>
    </div>

    <div>
    <h3>Contacto</h3>
    <ul>
        <li>info@plastiyes.com</li>
        <li>+54 11 1234-5678</li>
        <li>Buenos Aires, Argentina</li>
    </ul>
    </div>

    <div className="copyright">
    © 2026 Plastiyes Tienda. Todos los derechos reservados.
    </div>
</footer>
);
}

export default Footer;
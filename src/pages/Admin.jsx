import ProductList from '../components/productos/ProductList';
import CouponManager from '../components/cupones/CouponManager';

function Admin() {
return (
<section>
    <h2 className="titulo-seccion">Gestión de Productos</h2>
    <ProductList />
    <h2 className="titulo-seccion titulo-cupones">Gestión de Cupones</h2>
    <CouponManager />
</section>
);
}

export default Admin;
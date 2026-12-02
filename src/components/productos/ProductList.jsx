import { useState, useEffect, useCallback } from 'react';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import ProductForm from './ProductForm';

function ProductList() {
const [productos, setProductos] = useState([]);
const [cargando, setCargando] = useState(true);
const [error, setError] = useState(null);
const [productoEditar, setProductoEditar] = useState(null);

const traerProductos = useCallback(async () => {
try {
    setCargando(true);
    setError(null);
    const snapshot = await getDocs(collection(db, 'productos'));
    const lista = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    setProductos(lista);
} catch (err) {
    setError('No pudimos cargar los productos. Revisá tu conexión.');
} finally {
    setCargando(false);
}
}, []);

useEffect(() => {
traerProductos();
}, [traerProductos]);

const handleEliminar = async (producto) => {
const confirmar = window.confirm(`¿Eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`);
if (!confirmar) return;
try {
    await deleteDoc(doc(db, 'productos', producto.id));
    if (productoEditar?.id === producto.id) setProductoEditar(null);
    traerProductos();
} catch (err) {
    setError('Error al eliminar el producto.');
}
};

const handleGuardado = () => {
setProductoEditar(null);
traerProductos();
};

return (
<div className="gestion-grid">
    <div className="gestion-form-col">
    <ProductForm productoEditar={productoEditar} onGuardado={handleGuardado} />
    {productoEditar && (
        <button className="btn-cancelar" onClick={() => setProductoEditar(null)}>
        Cancelar edición
        </button>
    )}
    </div>

    <div className="gestion-lista-col">
    <h3>Productos existentes</h3>
    {cargando && <p className="estado-mensaje">Cargando productos...</p>}
    {error && <p className="form-error">{error}</p>}
    {!cargando && !error && (
        <div className="gestion-lista">
        {productos.map((producto) => (
            <div key={producto.id} className="gestion-item">
            <img src={producto.imagen} alt={producto.nombre} />
            <div className="gestion-item-info">
                <strong>{producto.nombre}</strong>
                <span>${producto.precio} · Stock: {producto.stock} {producto.oferta && '· 🔥 Oferta'}</span>
            </div>
            <div className="gestion-item-acciones">
                <button className="btn-editar" onClick={() => setProductoEditar(producto)}>
                Editar
                </button>
                <button className="btn-borrar" onClick={() => handleEliminar(producto)}>
                Eliminar
                </button>
            </div>
            </div>
        ))}
        {productos.length === 0 && (
            <p className="estado-mensaje">No hay productos. Agregá el primero.</p>
        )}
        </div>
    )}
    </div>
</div>
);
}

export default ProductList;
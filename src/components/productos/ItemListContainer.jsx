import { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../services/firebase';
import Item from './Item';

function ItemListContainer({ titulo, soloOfertas = false }) {
const [productos, setProductos] = useState([]);
const [cargando, setCargando] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
const traerProductos = async () => {
    try {
    setCargando(true);
    setError(null);
    const ref = collection(db, 'productos');
    const consulta = soloOfertas
        ? query(ref, where('oferta', '==', true))
        : ref;
    const snapshot = await getDocs(consulta);
    const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));
    setProductos(lista);
    } catch (err) {
    setError('No pudimos cargar los productos. Intentá de nuevo.');
    } finally {
    setCargando(false);
    }
};
traerProductos();
}, [soloOfertas]);

if (cargando) return <p className="estado-mensaje">Cargando productos...</p>;
if (error) return <p className="estado-mensaje error">{error}</p>;

return (
<section>
    <h2 className="titulo-seccion">{titulo}</h2>
    <div className="items-grid">
    {productos.map((producto) => (
        <Item key={producto.id} producto={producto} />
    ))}
    </div>
    {productos.length === 0 && (
    <p className="estado-mensaje">No hay productos para mostrar.</p>
    )}
</section>
);
}

export default ItemListContainer;
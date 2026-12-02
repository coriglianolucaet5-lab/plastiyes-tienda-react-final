import { useState, useEffect } from 'react';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';

function ProductForm({ productoEditar, onGuardado }) {
const [nombre, setNombre] = useState('');
const [precio, setPrecio] = useState('');
const [stock, setStock] = useState('');
const [imagen, setImagen] = useState('');
const [oferta, setOferta] = useState(false);
const [error, setError] = useState(null);
const [exito, setExito] = useState(null);
const [guardando, setGuardando] = useState(false);

useEffect(() => {
if (productoEditar) {
    setNombre(productoEditar.nombre);
    setPrecio(String(productoEditar.precio));
    setStock(String(productoEditar.stock));
    setImagen(productoEditar.imagen);
    setOferta(productoEditar.oferta);
} else {
    limpiarForm();
}
}, [productoEditar]);

const limpiarForm = () => {
setNombre('');
setPrecio('');
setStock('');
setImagen('');
setOferta(false);
};

const validar = () => {
if (!nombre.trim()) return 'El nombre es obligatorio.';
if (!precio || Number(precio) <= 0) return 'El precio debe ser mayor a 0.';
if (stock === '' || Number(stock) < 0) return 'El stock no puede ser negativo.';
if (!Number.isInteger(Number(stock))) return 'El stock debe ser un número entero.';
if (!imagen.trim()) return 'La imagen es obligatoria (URL o ruta local).';
return null;
};

const handleSubmit = async (e) => {
e.preventDefault();
setError(null);
setExito(null);

const mensajeError = validar();
if (mensajeError) {
    setError(mensajeError);
    return;
}

const datos = {
    nombre: nombre.trim(),
    precio: Number(precio),
    stock: Number(stock),
    imagen: imagen.trim(),
    oferta,
};

try {
    setGuardando(true);
    if (productoEditar) {
    await updateDoc(doc(db, 'productos', productoEditar.id), datos);
    setExito('Producto actualizado correctamente.');
    } else {
    await addDoc(collection(db, 'productos'), datos);
    setExito('Producto agregado correctamente.');
    limpiarForm();
    }
    if (onGuardado) onGuardado();
} catch (err) {
    setError('Error al guardar en Firebase. Revisá tu conexión.');
} finally {
    setGuardando(false);
}
};

return (
<form onSubmit={handleSubmit} className="product-form">
    <h3>{productoEditar ? `Editando: ${productoEditar.nombre}` : 'Nuevo Producto'}</h3>
    <label>
    Nombre
    <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Ej: Bolsa Azul"
    />
    </label>
    <div className="form-fila">
    <label>
        Precio ($)
        <input
        type="number"
        min="1"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        />
    </label>
    <label>
        Stock
        <input
        type="number"
        min="0"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        />
    </label>
    </div>
    <label>
    Imagen (URL web o ruta local)
    <input
        type="text"
        value={imagen}
        onChange={(e) => setImagen(e.target.value)}
        placeholder="https://... o /images/foto.jpg"
    />
    </label>
    <label className="form-checkbox">
    <input
        type="checkbox"
        checked={oferta}
        onChange={(e) => setOferta(e.target.checked)}
    />
    En oferta (aparece en Inicio)
    </label>
    {error && <p className="form-error">{error}</p>}
    {exito && <p className="form-exito">{exito}</p>}
    <button type="submit" className="btn-principal" disabled={guardando}>
    {guardando ? 'Guardando...' : productoEditar ? 'Guardar cambios' : 'Agregar producto'}
    </button>
</form>
);
}

export default ProductForm;
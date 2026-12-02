import { useState, useEffect, useCallback } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../services/firebase';

function CouponManager() {
const [cupones, setCupones] = useState([]);
const [codigo, setCodigo] = useState('');
const [descuento, setDescuento] = useState('');
const [activo, setActivo] = useState(true);
const [cargando, setCargando] = useState(true);
const [guardando, setGuardando] = useState(false);
const [error, setError] = useState(null);
const [exito, setExito] = useState(null);

const traerCupones = useCallback(async () => {
try {
    setCargando(true);
    const snapshot = await getDocs(collection(db, 'cupones'));
    const lista = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    setCupones(lista);
} catch (err) {
    setError('No pudimos cargar los cupones.');
} finally {
    setCargando(false);
}
}, []);

useEffect(() => {
traerCupones();
}, [traerCupones]);

const handleSubmit = async (e) => {
e.preventDefault();
setError(null);
setExito(null);

const codigoLimpio = codigo.trim().toUpperCase();
if (!codigoLimpio) {
    setError('El código es obligatorio.');
    return;
}
if (cupones.some((c) => c.codigo === codigoLimpio)) {
    setError('Ese código ya existe.');
    return;
}
const valor = Number(descuento);
if (!descuento || valor <= 0 || valor > 100) {
    setError('El descuento debe ser entre 1 y 100.');
    return;
}

try {
    setGuardando(true);
    await addDoc(collection(db, 'cupones'), {
    codigo: codigoLimpio,
    descuento: valor,
    activo,
    });
    setExito(`Cupón ${codigoLimpio} creado.`);
    setCodigo('');
    setDescuento('');
    setActivo(true);
    traerCupones();
} catch (err) {
    setError('Error al guardar el cupón.');
} finally {
    setGuardando(false);
}
};

const handleEliminar = async (cupon) => {
const confirmar = window.confirm(`¿Eliminar el cupón "${cupon.codigo}"?`);
if (!confirmar) return;
try {
    await deleteDoc(doc(db, 'cupones', cupon.id));
    traerCupones();
} catch (err) {
    setError('Error al eliminar el cupón.');
}
};

return (
<div className="gestion-grid">
    <div className="gestion-form-col">
    <form onSubmit={handleSubmit} className="product-form">
        <h3>Nuevo Cupón</h3>
        <label>
        Código
        <input
            type="text"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="Ej: VERANO20"
        />
        </label>
        <label>
        Descuento (%)
        <input
            type="number"
            min="1"
            max="100"
            value={descuento}
            onChange={(e) => setDescuento(e.target.value)}
        />
        </label>
        <label className="form-checkbox">
        <input
            type="checkbox"
            checked={activo}
            onChange={(e) => setActivo(e.target.checked)}
        />
        Activo
        </label>
        {error && <p className="form-error">{error}</p>}
        {exito && <p className="form-exito">{exito}</p>}
        <button type="submit" className="btn-principal" disabled={guardando}>
        {guardando ? 'Guardando...' : 'Crear cupón'}
        </button>
    </form>
    </div>

    <div className="gestion-lista-col">
    <h3>Cupones existentes</h3>
    {cargando && <p className="estado-mensaje">Cargando cupones...</p>}
    {!cargando && (
        <div className="gestion-lista">
        {cupones.map((cupon) => (
            <div key={cupon.id} className="gestion-item">
            <div className="gestion-item-info">
                <strong>{cupon.codigo}</strong>
                <span>
                {cupon.descuento}% OFF · {cupon.activo ? '✅ Activo' : '⛔ Inactivo'}
                </span>
            </div>
            <div className="gestion-item-acciones">
                <button className="btn-borrar" onClick={() => handleEliminar(cupon)}>
                Eliminar
                </button>
            </div>
            </div>
        ))}
        {cupones.length === 0 && (
            <p className="estado-mensaje">No hay cupones. Creá el primero.</p>
        )}
        </div>
    )}
    </div>
</div>
);
}

export default CouponManager;
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../services/firebase';

function Nosotros() {
const [equipo, setEquipo] = useState([]);
const [cargando, setCargando] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
const traerEquipo = async () => {
    try {
    setCargando(true);
    setError(null);
    const snapshot = await getDocs(collection(db, 'equipo'));
    const lista = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    setEquipo(lista);
    } catch (err) {
    setError('No pudimos cargar el equipo. Intentá de nuevo.');
    } finally {
    setCargando(false);
    }
};
traerEquipo();
}, []);

return (
<section>
    <h2 className="titulo-seccion">Nuestro Equipo</h2>
    <p className="nosotros-intro">
    Somos Plastiyes, una empresa argentina dedicada a soluciones de embalaje
    sustentable para consorcios y empresas. Detrás de cada bolsa hay personas
    que trabajan para que tu pedido llegue impecable.
    </p>
    {cargando && <p className="estado-mensaje">Cargando equipo...</p>}
    {error && <p className="form-error">{error}</p>}
    {!cargando && !error && (
    <div className="equipo-grid">
        {equipo.map((persona) => (
        <article key={persona.id} className="equipo-card">
            <img src={persona.foto} alt={persona.nombre} />
            <div className="equipo-info">
            <h3>{persona.nombre}</h3>
            <p className="equipo-rol">{persona.rol}</p>
            <a href={`mailto:${persona.email}`} className="equipo-email">
                {persona.email}
            </a>
            </div>
        </article>
        ))}
    </div>
    )}
    {!cargando && !error && equipo.length === 0 && (
    <p className="estado-mensaje">Todavía no hay integrantes cargados.</p>
    )}
</section>
);
}

export default Nosotros;
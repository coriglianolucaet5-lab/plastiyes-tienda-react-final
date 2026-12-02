import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Login() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [esRegistro, setEsRegistro] = useState(false);
const [error, setError] = useState(null);
const [cargando, setCargando] = useState(false);
const { login, signup } = useAuth();
const navigate = useNavigate();

const handleSubmit = async (e) => {
e.preventDefault();
setError(null);

if (!email || !password) {
    setError('Completá email y contraseña.');
    return;
}
if (password.length < 6) {
    setError('La contraseña debe tener al menos 6 caracteres.');
    return;
}

try {
    setCargando(true);
    if (esRegistro) {
    await signup(email, password);
    } else {
    await login(email, password);
    }
    navigate('/admin');
} catch (err) {
    if (err.code === 'auth/email-already-in-use') {
    setError('Ese email ya está registrado.');
    } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
    setError('Email o contraseña incorrectos.');
    } else {
    setError('Ocurrió un error. Intentá de nuevo.');
    }
} finally {
    setCargando(false);
}
};

return (
<section className="auth-section">
    <h2>{esRegistro ? 'Crear cuenta' : 'Ingresar'}</h2>
    <form onSubmit={handleSubmit} className="auth-form">
    <label>
        Email
        <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@email.com"
        />
    </label>
    <label>
        Contraseña
        <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mínimo 6 caracteres"
        />
    </label>
    {error && <p className="form-error">{error}</p>}
    <button type="submit" className="btn-principal" disabled={cargando}>
        {cargando ? 'Procesando...' : esRegistro ? 'Registrarme' : 'Ingresar'}
    </button>
    </form>
    <button className="btn-toggle-auth" onClick={() => setEsRegistro(!esRegistro)}>
    {esRegistro ? '¿Ya tenés cuenta? Ingresá' : '¿No tenés cuenta? Registrate'}
    </button>
</section>
);
}

export default Login;
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';
import ItemListContainer from './components/productos/ItemListContainer';
import Login from './components/auth/Login';
import RutaProtegida from './components/auth/RutaProtegida';
import Carrito from './components/carrito/Carrito';
import Admin from './pages/Admin';
import Nosotros from './pages/Nosotros';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Layout>
            <Routes>
              <Route path="/" element={
                <div style={{ textAlign: 'center', marginTop: '10vh' }}>
                  <h2>Bienvenido a Plastiyes</h2>
                  <p style={{ marginTop: '1rem', opacity: 0.7 }}>
                    Tu tienda de embalaje sustentable.
                  </p>
                </div>
              } />
              <Route path="/" element={<ItemListContainer titulo="Productos en Oferta" soloOfertas={true} />} />
              <Route path="/productos" element={<ItemListContainer titulo="Catálogo Completo" />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={
              <RutaProtegida>
                <Admin />
              </RutaProtegida>
            } />
            </Routes>
          </Layout>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
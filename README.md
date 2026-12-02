# Plastiyes Tienda | React + Firebase

Tienda de embalaje sustentable desarrollada como proyecto final del curso de React (Talento Tech). Implementa CRUD completo de productos y cupones, carrito de compras con Context API y autenticación de usuarios con Firebase.

## ✨ Funcionalidades

- **Catálogo** con filtro de ofertas en Inicio y vista completa en Productos.
- **Carrito de compras** global (agregar, eliminar, vaciar) con Context API.
- **Autenticación** de usuarios con Firebase Auth (login y registro).
- **Panel de gestión protegido** (/admin) solo accesible a usuarios logueados.
- **CRUD de productos**: crear, leer, editar y eliminar contra Firestore.
- **CRUD de cupones**: crear y eliminar contra Firestore.
- **Sección Nosotros** con lectura del equipo desde Firestore.
- Diseño responsivo y compatibilidad multi-navegador.

## 🛠️ Tecnologías

- React + Vite
- React Router DOM
- Context API (AuthContext + CartContext)
- Firebase (Firestore + Authentication)

## 🚀 Instalación y ejecución local

1. Clonar el repositorio:
   git clone (https://github.com/coriglianolucaet5-lab/plastiyes-tienda-react-final.git)
   cd proyecto-final

2. Instalar dependencias:
   npm install         

3. Levantar el servidor de desarrollo:
   npm run dev         

4. Abrir http://localhost:5173 en el navegador.

## 🔐 Usuario de prueba (Administrador)

Para acceder al panel de Gestión de Productos y Cupones:
Email: admin@plastiyes.com
Contraseña: admin123

## 📦 Build de producción

npm run build
npm run preview

## 🌐 Deploy

Desplegado en: https://plastiyes-tienda-react-final.vercel.app/


---

- https://github.com/coriglianolucaet5-lab/plastiyes-tienda-react-final.git → la URL del repo GitHub
- https://plastiyes-tienda-react-final.vercel.app/ → la URL del deploy


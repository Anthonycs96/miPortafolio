export const projects = [
  {
    "id": 1,
    "title": "Gestión de restaurante — Frontend",
    "shortDescription": "Mesas, pedidos y órdenes con React y Zustand.",
    "description": "Interfaz de práctica para un restaurante: navegación por mesas, carrito de productos y consulta de órdenes. Se conecta con P-Backend. La experiencia completa requiere configurar el esquema MySQL y datos iniciales.",
    "technologies": [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "React Router"
    ],
    "features": [
      "Navegación entre mesas y pedidos",
      "Carrito de productos por mesa",
      "Estado compartido de autenticación",
      "Consumo de API REST"
    ],
    "type": "Proyecto de práctica",
    "estado": "En desarrollo",
    "githubUrl": "https://github.com/Anthonycs96/P-Frontend",
    "image": "/projects/restaurant-frontend.svg"
  },
  {
    "id": 2,
    "title": "Gestión de restaurante — API",
    "shortDescription": "API REST de productos, mesas y órdenes con Express y MySQL.",
    "description": "Backend organizado en rutas, controladores y middleware. Incluye autenticación JWT y operaciones de restaurante. Es un proyecto de aprendizaje que necesita el esquema de base de datos y validaciones adicionales para un uso real.",
    "technologies": [
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
      "bcryptjs"
    ],
    "features": [
      "Registro e inicio de sesión",
      "Productos y categorías",
      "Mesas y órdenes",
      "Configuración por variables de entorno"
    ],
    "type": "Proyecto de práctica",
    "estado": "En desarrollo",
    "githubUrl": "https://github.com/Anthonycs96/P-Backend",
    "image": "/projects/restaurant-api.svg"
  },
  {
    "id": 3,
    "title": "Juego de reflejos — Servidor",
    "shortDescription": "Salas de dos jugadores y puntuaciones en tiempo real.",
    "description": "Prototipo de servidor con Socket.IO que sincroniza salas y puntuaciones. El código disponible corresponde al servidor; el cliente está referenciado en Git y no se incluye en un clon normal.",
    "technologies": [
      "Node.js",
      "Express",
      "Socket.IO",
      "JavaScript"
    ],
    "features": [
      "Salas para dos participantes",
      "Inicio de partida por eventos",
      "Sincronización de puntuaciones",
      "Limpieza de salas vacías"
    ],
    "type": "Prototipo",
    "estado": "En desarrollo",
    "githubUrl": "https://github.com/Anthonycs96/ProyectoVideoJuego",
    "image": "/projects/realtime-game.svg"
  }
]

// 1. Importaciones
require('dotenv').config(); // Carga las variables de entorno desde .env
const express = require('express');
const routes = require('./src/routes/index.routes');
const { swaggerUi, swaggerSpec } = require('./src/docs/swagger');

// 2. Inicialización
const app = express();
const PORT = process.env.PORT || 3000;

// 3. Middlewares
// Middleware para parsear cuerpos de petición en formato JSON.
app.use(express.json());

// 4. Rutas
// Ruta principal de la API.
app.use('/', routes);
// Ruta para la documentación de Swagger UI.
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 5. Iniciar el servidor
app.listen(PORT, () => {
  console.log(` Servidor de Publisher API corriendo en http://localhost:${PORT}`);
  console.log(` Documentación de Swagger disponible en http://localhost:${PORT}/api-docs`);
});
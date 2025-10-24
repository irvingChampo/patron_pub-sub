// 1. Importaciones
require('dotenv').config();
const express = require('express');
const routes = require('./src/routes/index.routes');
const { listenForMessages } = require('./src/services/pubsub.service');
const { swaggerUi, swaggerSpec } = require('./src/docs/swagger');

// 2. Inicialización
const app = express();
const PORT = process.env.PORT || 3001;
const SUBSCRIPTION_ID = process.env.SUBSCRIPTION_ID;

// 3. Middlewares
app.use(express.json());

// 4. Rutas
app.use('/', routes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 5. Iniciar el servidor
app.listen(PORT, () => {
  console.log(` Servidor de Subscriber API corriendo en http://localhost:${PORT}`);
  console.log(` Documentación de Swagger disponible en http://localhost:${PORT}/api-docs`);
  
  // 6. Iniciar el listener de Pub/Sub
  // Una vez que el servidor está en marcha, comenzamos a escuchar los mensajes.
  if (!SUBSCRIPTION_ID) {
    console.error(" Error: La variable de entorno SUBSCRIPTION_ID no está definida.");
    console.error("Por favor, añádela a tu archivo .env");
    process.exit(1); // Detiene la aplicación si la configuración es incorrecta.
  }
  
  listenForMessages(SUBSCRIPTION_ID);
});
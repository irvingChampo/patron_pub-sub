const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Definición base de la especificación OpenAPI/Swagger.
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Subscriber API',
    version: '1.0.0',
    description: 'Microservicio que escucha mensajes de Google Cloud Pub/Sub y los expone a través de un endpoint.',
  },
  servers: [
    {
      url: `http://localhost:${process.env.PORT || 3001}`,
      description: 'Servidor de desarrollo local',
    },
  ],
};

// Opciones para swagger-jsdoc.
const options = {
  swaggerDefinition,
  // Rutas a los archivos que contienen las anotaciones de la API.
  apis: ['./src/routes/*.js'],
};

// Inicializamos swagger-jsdoc.
const swaggerSpec = swaggerJSDoc(options);

// Exportamos el middleware de UI y la especificación.
module.exports = {
  swaggerUi,
  swaggerSpec,
};
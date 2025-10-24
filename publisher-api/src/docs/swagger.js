const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Definición base de la especificación OpenAPI/Swagger.
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Publisher API',
    version: '1.0.0',
    description: 'Microservicio encargado de publicar mensajes en Google Cloud Pub/Sub.',
  },
  servers: [
    {
      url: `http://localhost:${process.env.PORT || 3000}`,
      description: 'Servidor de desarrollo local',
    },
  ],
};

// Opciones para swagger-jsdoc.
const options = {
  swaggerDefinition,
  // Rutas a los archivos que contienen las anotaciones de la API (nuestros archivos de rutas).
  apis: ['./src/routes/*.js'],
};

// Inicializamos swagger-jsdoc.
const swaggerSpec = swaggerJSDoc(options);

// Exportamos el middleware de UI y la especificación.
module.exports = {
  swaggerUi,
  swaggerSpec,
};
const { PubSub } = require('@google-cloud/pubsub');

// Creamos un nuevo cliente de Pub/Sub.
const pubSubClient = new PubSub();

// Array en memoria para almacenar los mensajes recibidos.
// En una aplicación real, esto podría ser una base de datos.
const messages = [];

/**
 * Escucha los mensajes de una suscripción de Pub/Sub.
 * @param {string} subscriptionId - El ID de la suscripción de Pub/Sub.
 */
function listenForMessages(subscriptionId) {
  // Obtenemos una referencia a la suscripción desde el cliente.
  const subscription = pubSubClient.subscription(subscriptionId);

  // Creamos un manejador de eventos para los mensajes.
  const messageHandler = (message) => {
    const messageData = JSON.parse(message.data.toString());
    console.log(`📬 Mensaje recibido de ${subscriptionId}:`, messageData);
    
    // Añadimos el mensaje al principio del array.
    messages.unshift({
      id: message.id,
      data: messageData,
      receivedAt: new Date().toISOString(),
    });

    // "Ack" (Acknowledge) el mensaje para informar a Pub/Sub que lo hemos recibido
    // y procesado, para que no lo vuelva a enviar.
    message.ack();
  };

  // Creamos un manejador de eventos para los errores.
  const errorHandler = (error) => {
    console.error(` ERROR al recibir mensajes de ${subscriptionId}:`, error);
  };

  // Registramos los manejadores de eventos en la suscripción.
  subscription.on('message', messageHandler);
  subscription.on('error', errorHandler);

  console.log(` Escuchando mensajes en la suscripción "${subscriptionId}"...`);
}

/**
 * Obtiene todos los mensajes que han sido almacenados en memoria.
 * @returns {Array} - Una lista de los mensajes recibidos.
 */
function getReceivedMessages() {
  return messages;
}

// Exportamos las funciones.
module.exports = {
  listenForMessages,
  getReceivedMessages,
};
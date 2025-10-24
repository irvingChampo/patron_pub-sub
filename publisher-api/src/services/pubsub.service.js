// Importamos el cliente de Google Cloud Pub/Sub
const { PubSub } = require('@google-cloud/pubsub');

// Creamos una nueva instancia del cliente de Pub/Sub
const pubSubClient = new PubSub();

/**
 * Publica un mensaje en un tema de Pub/Sub.
 * @param {string} topicId - El ID del tema de Pub/Sub al que se publicará el mensaje.
 * @param {object} message - El objeto de mensaje que se va a publicar.
 */
async function publishMessage(topicId, message) {
  // Convertimos el objeto de mensaje en un buffer de datos, que es el formato que Pub/Sub espera.
  const dataBuffer = Buffer.from(JSON.stringify(message));

  try {
    // Usamos el cliente para publicar el buffer de datos en el tema especificado.
    const messageId = await pubSubClient.topic(topicId).publishMessage({ data: dataBuffer });
    console.log(` Mensaje ${messageId} publicado en el tema ${topicId}.`);
    return messageId;
  } catch (error) {
    console.error(` Error al publicar el mensaje en ${topicId}:`, error);
    // Lanzamos el error para que sea capturado por el controlador.
    throw error;
  }
}

// Exportamos la función para que pueda ser utilizada en otros archivos.
module.exports = {
  publishMessage,
};
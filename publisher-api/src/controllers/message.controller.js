// Importamos el servicio de Pub/Sub que acabamos de crear.
const pubSubService = require('../services/pubsub.service');

// Obtenemos el ID del tema desde nuestras variables de entorno.
const TOPIC_ID = process.env.TOPIC_ID;

/**
 * Controlador para manejar la petición de publicación de un mensaje.
 * @param {object} req - El objeto de solicitud de Express.
 * @param {object} res - El objeto de respuesta de Express.
 */
const publishMessageController = async (req, res) => {
  try {
    // 1. Validamos la entrada: Verificamos que el cuerpo de la petición (req.body) no esté vacío.
    if (!req.body || Object.keys(req.body).length === 0) {
      console.log(" Petición recibida sin cuerpo (body).");
      return res.status(400).json({
        success: false,
        message: "El cuerpo de la petición no puede estar vacío. Se necesita un JSON.",
      });
    }

    // 2. Extraemos el mensaje del cuerpo de la petición.
    const message = req.body;
    console.log(` Petición recibida para publicar mensaje:`, message);

    // 3. Llamamos al servicio para publicar el mensaje.
    // Pasamos el ID del tema y el mensaje que queremos enviar.
    const messageId = await pubSubService.publishMessage(TOPIC_ID, message);

    // 4. Respondemos al cliente con éxito.
    res.status(200).json({
      success: true,
      message: `Mensaje publicado exitosamente.`,
      messageId: messageId,
    });

  } catch (error) {
    // Si ocurre cualquier error durante el proceso, lo capturamos aquí.
    console.error(" Error en el controlador de publicación:", error);
    res.status(500).json({
      success: false,
      message: "Error interno del servidor al intentar publicar el mensaje.",
      error: error.message,
    });
  }
};

// Exportamos el controlador.
module.exports = {
  publishMessageController,
};
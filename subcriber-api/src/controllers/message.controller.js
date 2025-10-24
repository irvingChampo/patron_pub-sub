// Importamos el servicio de Pub/Sub.
const pubSubService = require('../services/pubsub.service');

/**
 * Controlador para obtener la lista de mensajes recibidos.
 * @param {object} req - El objeto de solicitud de Express (no se usa aquí).
 * @param {object} res - El objeto de respuesta de Express.
 */
const getMessagesController = (req, res) => {
  try {
    // Obtenemos los mensajes desde el servicio.
    const messages = pubSubService.getReceivedMessages();

    // Respondemos al cliente con la lista de mensajes.
    res.status(200).json({
      success: true,
      message: `Total de mensajes recibidos: ${messages.length}`,
      data: messages,
    });

  } catch (error) {
    // Manejo de cualquier error inesperado.
    console.error(" Error en el controlador getMessages:", error);
    res.status(500).json({
      success: false,
      message: "Error interno del servidor.",
    });
  }
};

// Exportamos el controlador.
module.exports = {
  getMessagesController,
};
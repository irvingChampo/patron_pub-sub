const { Router } = require('express');
const { publishMessageController } = require('../controllers/message.controller');

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Messaging
 *   description: Endpoints para la publicación de mensajes
 */

/**
 * @swagger
 * /publish:
 *   post:
 *     summary: Publica un mensaje en el tema de Pub/Sub.
 *     tags: [Messaging]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: El objeto JSON que deseas publicar. Puede tener cualquier estructura.
 *             example:
 *               user: "Alice"
 *               action: "login"
 *               timestamp: "2025-10-24T10:00:00Z"
 *     responses:
 *       '200':
 *         description: El mensaje fue publicado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Mensaje publicado exitosamente."
 *                 messageId:
 *                   type: string
 *                   example: "71238471239"
 *       '400':
 *         description: Petición inválida (ej. cuerpo vacío).
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "El cuerpo de la petición no puede estar vacío."
 *       '500':
 *         description: Error interno del servidor.
 */
router.post('/publish', publishMessageController);

module.exports = router;
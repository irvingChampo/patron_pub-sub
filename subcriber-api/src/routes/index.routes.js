const { Router } = require('express');
const { getMessagesController } = require('../controllers/message.controller');

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Messaging
 *   description: Endpoints para consultar mensajes recibidos
 */

/**
 * @swagger
 * /messages:
 *   get:
 *     summary: Obtiene la lista de todos los mensajes recibidos y almacenados en memoria.
 *     tags: [Messaging]
 *     responses:
 *       '200':
 *         description: Una lista de mensajes.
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
 *                   example: "Total de mensajes recibidos: 1"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "71238471239"
 *                       data:
 *                         type: object
 *                         example:
 *                           user: "Alice"
 *                           action: "login"
 *                       receivedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-10-24T10:05:00.123Z"
 *       '500':
 *         description: Error interno del servidor.
 */
router.get('/messages', getMessagesController);

module.exports = router;
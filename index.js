// index.js
const express = require('express');
const crypto = require('crypto');
const { key, iv } = require('./clave');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
const port = 3000;

// Configuración de Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Encriptación',
            version: '1.0.0',
            description: 'API para encriptar y desencriptar textos usando AES-256-CBC',
        },
    },
    apis: ['./index.js'],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.use(express.json({limit: '10mb'})); // Para poder procesar JSON en las peticiones

// Función de cifrado
function encrypt(text) {
    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
}

// Función de descifrado
function decrypt(encryptedText) {
    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}

/**
 * @swagger
 * /encrypt:
 *   post:
 *     summary: Encripta un texto
 *     description: Encripta un texto o objeto JSON usando AES-256-CBC
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *                 description: Texto a encriptar
 *             example:
 *               text: "Hola Mundo"
 *     responses:
 *       200:
 *         description: Texto encriptado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 encryptedText:
 *                   type: string
 *       400:
 *         description: Error en la solicitud
 *       500:
 *         description: Error del servidor
 */
app.post('/encrypt', (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ error: 'El cuerpo de la petición está vacío' });
        }
        const { text } = req.body;
        if (!text) {
            return res.status(400).json({ error: 'Se requiere un texto para cifrar' });
        }
        // Convertir a string si es un objeto
        const textToEncrypt = typeof text === 'object' ? JSON.stringify(text) : text;
        const encryptedText = encrypt(textToEncrypt);
        res.json({ encryptedText });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error al procesar la solicitud',
            details: error.message 
        });
    }
});

/**
 * @swagger
 * /decrypt:
 *   post:
 *     summary: Desencripta un texto
 *     description: Desencripta un texto previamente encriptado con AES-256-CBC
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               encryptedText:
 *                 type: string
 *                 description: Texto encriptado a desencriptar
 *     responses:
 *       200:
 *         description: Texto desencriptado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 decryptedText:
 *                   type: string
 *       400:
 *         description: Error en la solicitud
 *       500:
 *         description: Error del servidor
 */
app.post('/decrypt', (req, res) => {
    const { encryptedText } = req.body;
    if (!encryptedText) {
        return res.status(400).json({ error: 'Se requiere un texto cifrado para descifrar' });
    }
    try {
        const decryptedText = decrypt(encryptedText);
        // Intentar parsear el resultado como JSON si es posible
        try {
            const jsonResult = JSON.parse(decryptedText);
            res.json({ decryptedText: jsonResult });
        } catch {
            res.json({ decryptedText });
        }
    } catch (error) {
        res.status(400).json({ error: 'Error al descifrar, el texto o la clave podrían ser inválidos' });
    }
});

app.listen(port, () => {
    console.log(`Servidor de cifrado/descifrado escuchando en http://localhost:${port}`);
});
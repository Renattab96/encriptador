// claves.js
const crypto = require('crypto');

// Genera una clave aleatoria de 256 bits (32 bytes)
const key = crypto.randomBytes(32);
// Genera un vector de inicialización (IV) de 128 bits (16 bytes)
const iv = crypto.randomBytes(16);

module.exports = { key, iv };
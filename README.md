# API de Encriptación

API REST para encriptar y desencriptar textos usando el algoritmo AES-256-CBC.

## Características

- Encriptación usando AES-256-CBC
- Soporte para textos y objetos JSON
- Documentación con Swagger
- Manejo de errores
- Límite de tamaño configurable para las peticiones

## Requisitos

- Node.js >= 12.x
- npm >= 6.x

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd encriptador
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar el servidor:
```bash
node index.js
```

El servidor estará disponible en `http://localhost:3000`

## Uso

### Documentación API

Accede a la documentación interactiva en: `http://localhost:3000/api-docs`

### Endpoints

#### Encriptar texto
```bash
POST /encrypt
Content-Type: application/json

{
    "text": "Texto a encriptar"
}
```

#### Desencriptar texto
```bash
POST /decrypt
Content-Type: application/json

{
    "encryptedText": "texto_encriptado"
}
```

## Seguridad

- Usa AES-256-CBC para encriptación
- Vector de inicialización (IV) aleatorio
- Clave de 256 bits generada aleatoriamente
- Límite de tamaño en peticiones (10MB)

## Tecnologías

- Express.js
- Node.js crypto module
- Swagger UI Express
- Swagger JSDoc
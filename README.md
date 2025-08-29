# URL2PDF Backend Node.js

Este es un backend en Node.js que consume el servicio SOAP del `url2pdf-app-server` y proporciona una API REST para clientes.

## Características

- ✅ API REST completa para URL2PDF
- ✅ Autenticación JWT
- ✅ Consumo del servicio SOAP del app-server
- ✅ Respuestas mock cuando el SOAP no está disponible
- ✅ Logging completo con Winston
- ✅ Middleware de seguridad (Helmet, CORS)
- ✅ Manejo de errores robusto

## Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Crear archivo .env:**
```bash
# Copiar el archivo .env.example y configurar las variables
cp .env.example .env
```

Variables de entorno necesarias:
```env
# Server Configuration
PORT=8081
HOST=0.0.0.0
NODE_ENV=development

# SOAP Service Configuration (url2pdf-app-server)
SOAP_URL=http://localhost:8080/soap/UrlService?wsdl
SOAP_TIMEOUT=30000

# JWT Configuration
JWT_SECRET=mySecretKey123456789012345678901234567890
JWT_EXPIRES_IN=24h

# CORS Configuration
CORS_ORIGIN=http://localhost:3000,http://localhost:4200

# Logging
LOG_LEVEL=info

# Users file
USERS_FILE=users.json
```

## Uso

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

## Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/me` - Obtener perfil del usuario (requiere auth)

### URL2PDF
- `POST /api/url2pdf/submit` - Enviar URLs para conversión (requiere auth)
- `GET /api/url2pdf/status/:requestId` - Obtener estado de una solicitud (requiere auth)
- `GET /api/url2pdf/files` - Listar archivos del usuario (requiere auth)
- `GET /api/url2pdf/download/:fileId` - Descargar archivo (requiere auth)
- `GET /api/url2pdf/health` - Verificar estado del servicio SOAP

### Sistema
- `GET /health` - Health check del servidor
- `GET /` - Información de la API

## Ejemplos de uso

### 1. Registrar un usuario
```bash
curl -X POST http://localhost:8081/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### 2. Iniciar sesión
```bash
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### 3. Enviar URLs para conversión
```bash
curl -X POST http://localhost:8081/api/url2pdf/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"urls": ["https://example.com", "https://google.com"]}'
```

### 4. Verificar estado
```bash
curl -X GET http://localhost:8081/api/url2pdf/status/YOUR_REQUEST_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Estructura del proyecto

```
backend-node/
├── src/
│   ├── config/
│   │   └── config.js          # Configuración de la aplicación
│   ├── controllers/
│   │   ├── authController.js  # Controlador de autenticación
│   │   └── urlController.js   # Controlador de URL2PDF
│   ├── middleware/
│   │   └── auth.js           # Middleware de autenticación
│   ├── routes/
│   │   ├── auth.js           # Rutas de autenticación
│   │   └── url.js            # Rutas de URL2PDF
│   ├── services/
│   │   ├── authService.js    # Servicio de autenticación
│   │   └── soapService.js    # Servicio SOAP
│   ├── utils/
│   │   └── logger.js         # Utilidad de logging
│   └── app.js                # Aplicación principal
├── package.json
└── README.md
```

## Dependencias

- **express**: Framework web
- **soap**: Cliente SOAP para conectar con el app-server
- **jsonwebtoken**: Autenticación JWT
- **bcryptjs**: Hashing de contraseñas
- **winston**: Logging
- **helmet**: Seguridad
- **cors**: CORS
- **morgan**: Logging de requests
- **dotenv**: Variables de entorno

## Notas importantes

1. **Servicio SOAP**: Este backend se conecta al servicio SOAP del `url2pdf-app-server` que debe estar ejecutándose en el puerto 8080.

2. **Respuestas mock**: Si el servicio SOAP no está disponible, el backend devuelve respuestas simuladas para permitir el desarrollo y testing.

3. **Autenticación**: Todos los endpoints de URL2PDF requieren un token JWT válido en el header `Authorization: Bearer <token>`.

4. **Usuarios**: Los usuarios se almacenan en un archivo JSON local (`users.json`). En producción, deberías usar una base de datos.

5. **Logs**: Los logs se guardan en la carpeta `logs/` y también se muestran en consola en desarrollo.

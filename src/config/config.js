require('dotenv').config();

const config = {
  // Server configuration
  port: process.env.PORT || 8081,
  host: process.env.HOST || '0.0.0.0',
  
  // SOAP service configuration (from url2pdf-app-server)
  soap: {
    url: process.env.SOAP_URL || 'http://localhost:8080/soap/UrlService?wsdl',
    timeout: parseInt(process.env.SOAP_TIMEOUT) || 30000
  },
  
  // JWT configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'mySecretKey123456789012345678901234567890',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  },
  
  // CORS configuration
  cors: {
    origin: process.env.CORS_ORIGIN || ['http://localhost:3000', 'http://localhost:4200'],
    credentials: true
  },
  
  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info'
  },
  
  // Users file for authentication
  usersFile: process.env.USERS_FILE || 'users.json'
};

module.exports = config;

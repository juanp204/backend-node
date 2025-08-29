const authService = require('../services/authService');
const logger = require('../utils/logger');

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      logger.warn('No authorization header provided');
      return res.status(401).json({
        success: false,
        message: 'Authorization header required'
      });
    }

    if (!authHeader.startsWith('Bearer ')) {
      logger.warn('Invalid authorization header format');
      return res.status(401).json({
        success: false,
        message: 'Invalid authorization header format'
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    const decoded = authService.verifyToken(token);

    if (!decoded) {
      logger.warn('Invalid or expired token');
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }

    // Add user information to request object
    req.user = {
      username: decoded.username,
      userId: decoded.userId
    };

    logger.info(`Request authenticated for user: ${decoded.username}`);
    next();
    
  } catch (error) {
    logger.error('Error in auth middleware:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = authMiddleware;

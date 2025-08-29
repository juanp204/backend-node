const authService = require('../services/authService');
const logger = require('../utils/logger');

class AuthController {
  async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username and password are required'
        });
      }

      const token = await authService.authenticate(username, password);

      if (!token) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      logger.info(`User '${username}' logged in successfully`);

      return res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          token: token,
          username: username
        }
      });

    } catch (error) {
      logger.error('Error in login:', error.message);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  async register(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username and password are required'
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters long'
        });
      }

      await authService.register(username, password);

      logger.info(`User '${username}' registered successfully`);

      return res.status(201).json({
        success: true,
        message: 'User registered successfully'
      });

    } catch (error) {
      if (error.message === 'User already exists') {
        return res.status(409).json({
          success: false,
          message: 'User already exists'
        });
      }

      logger.error('Error in register:', error.message);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  async me(req, res) {
    try {
      // User information is already available from auth middleware
      return res.status(200).json({
        success: true,
        data: {
          username: req.user.username,
          userId: req.user.userId
        }
      });

    } catch (error) {
      logger.error('Error in me:', error.message);
      return res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
}

module.exports = new AuthController();

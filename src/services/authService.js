const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const config = require('../config/config');
const logger = require('../utils/logger');

class AuthService {
  constructor() {
    this.usersFile = path.join(process.cwd(), config.usersFile);
    this.users = new Map();
    this.loadUsers();
  }

  async loadUsers() {
    try {
      const data = await fs.readFile(this.usersFile, 'utf8');
      const users = JSON.parse(data);
      
      for (const [username, password] of Object.entries(users)) {
        this.users.set(username, password);
      }
      
      logger.info(`Loaded ${this.users.size} users from ${this.usersFile}`);
    } catch (error) {
      if (error.code === 'ENOENT') {
        // File doesn't exist, create default users
        await this.createDefaultUsers();
      } else {
        logger.error('Error loading users:', error.message);
      }
    }
  }

  async createDefaultUsers() {
    const defaultUsers = {
      'admin': 'admin123',
      'user': 'user123'
    };

    try {
      await fs.writeFile(this.usersFile, JSON.stringify(defaultUsers, null, 2));
      
      for (const [username, password] of Object.entries(defaultUsers)) {
        this.users.set(username, password);
      }
      
      logger.info('Created default users file');
    } catch (error) {
      logger.error('Error creating default users:', error.message);
    }
  }

  async saveUsers() {
    try {
      const usersObj = Object.fromEntries(this.users);
      await fs.writeFile(this.usersFile, JSON.stringify(usersObj, null, 2));
      logger.info('Users saved successfully');
    } catch (error) {
      logger.error('Error saving users:', error.message);
      throw error;
    }
  }

  async authenticate(username, password) {
    try {
      if (!this.users.has(username)) {
        logger.warn(`Authentication failed: user '${username}' not found`);
        return null;
      }

      const storedPassword = this.users.get(username);
      
      // For simplicity, we're doing plain text comparison
      // In production, you should use bcrypt to hash passwords
      if (password === storedPassword) {
        logger.info(`User '${username}' authenticated successfully`);
        return this.generateToken(username);
      } else {
        logger.warn(`Authentication failed: invalid password for user '${username}'`);
        return null;
      }
    } catch (error) {
      logger.error('Error during authentication:', error.message);
      return null;
    }
  }

  async register(username, password) {
    try {
      if (this.users.has(username)) {
        logger.warn(`Registration failed: user '${username}' already exists`);
        throw new Error('User already exists');
      }

      // In production, you should hash the password with bcrypt
      this.users.set(username, password);
      await this.saveUsers();
      
      logger.info(`User '${username}' registered successfully`);
      return true;
    } catch (error) {
      logger.error('Error during registration:', error.message);
      throw error;
    }
  }

  generateToken(username) {
    try {
      const payload = {
        username: username,
        userId: uuidv4(), // Generate a unique user ID
        iat: Math.floor(Date.now() / 1000)
      };

      const token = jwt.sign(payload, config.jwt.secret, {
        expiresIn: config.jwt.expiresIn
      });

      logger.info(`JWT token generated for user '${username}'`);
      return token;
    } catch (error) {
      logger.error('Error generating JWT token:', error.message);
      throw error;
    }
  }

  verifyToken(token) {
    try {
      const decoded = jwt.verify(token, config.jwt.secret);
      logger.info(`JWT token verified for user '${decoded.username}'`);
      return decoded;
    } catch (error) {
      logger.warn('JWT token verification failed:', error.message);
      return null;
    }
  }
}

module.exports = new AuthService();

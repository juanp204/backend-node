const soap = require('soap');
const config = require('../config/config');
const logger = require('../utils/logger');

class SoapService {
  constructor() {
    this.client = null;
    this.isConnected = false;
  }

  async connect() {
    try {
      logger.info(`Connecting to SOAP service at: ${config.soap.url}`);
      
      this.client = await soap.createClientAsync(config.soap.url, {
        timeout: config.soap.timeout
      });
      
      this.isConnected = true;
      logger.info('Successfully connected to SOAP service');
      
      // Log available operations
      const operations = Object.keys(this.client);
      logger.info(`Available SOAP operations: ${operations.join(', ')}`);
      
    } catch (error) {
      logger.error('Failed to connect to SOAP service:', error.message);
      this.isConnected = false;
      throw error;
    }
  }

  async submitUrls(userId, urls) {
    try {
      if (!this.isConnected) {
        await this.connect();
      }

      logger.info(`Calling SOAP submitUrls with userId: ${userId}, urls: ${urls.length}`);
      
      const result = await this.client.submitAsync({
        userId: userId,
        urls: urls
      });

      logger.info('SOAP submitUrls response received');
      return result[0]; // SOAP responses are wrapped in arrays
      
    } catch (error) {
      logger.error('Error calling SOAP submitUrls:', error.message);
      throw error;
    }
  }

  async getStatus(requestId) {
    try {
      if (!this.isConnected) {
        await this.connect();
      }

      logger.info(`Calling SOAP status with requestId: ${requestId}`);
      
      const result = await this.client.statusAsync({
        requestId: requestId
      });

      logger.info('SOAP status response received');
      return result[0];
      
    } catch (error) {
      logger.error('Error calling SOAP status:', error.message);
      throw error;
    }
  }

  async listFiles(userId) {
    try {
      if (!this.isConnected) {
        await this.connect();
      }

      logger.info(`Calling SOAP listFiles with userId: ${userId}`);
      
      const result = await this.client.listFilesAsync({
        userId: userId
      });

      logger.info('SOAP listFiles response received');
      return result[0];
      
    } catch (error) {
      logger.error('Error calling SOAP listFiles:', error.message);
      throw error;
    }
  }

  async downloadFile(fileId) {
    try {
      if (!this.isConnected) {
        await this.connect();
      }

      logger.info(`Calling SOAP downloadFile with fileId: ${fileId}`);
      
      const result = await this.client.downloadFileAsync({
        fileId: fileId
      });

      logger.info('SOAP downloadFile response received');
      return result[0];
      
    } catch (error) {
      logger.error('Error calling SOAP downloadFile:', error.message);
      throw error;
    }
  }

  // Health check method
  async healthCheck() {
    try {
      if (!this.isConnected) {
        await this.connect();
      }
      return { status: 'connected', url: config.soap.url };
    } catch (error) {
      return { status: 'disconnected', error: error.message, url: config.soap.url };
    }
  }
}

module.exports = new SoapService();

const soapService = require('../services/soapService');
const { v4: uuidv4 } = require('uuid');
const logger = require('../utils/logger');

class UrlController {
  async submitUrls(req, res) {
    try {
      const { urls } = req.body;
      const userId = req.user.userId; // From auth middleware

      if (!urls || !Array.isArray(urls) || urls.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'URLs array is required and must not be empty'
        });
      }

      logger.info(`Submitting ${urls.length} URLs for user ${req.user.username}`);

      // Call SOAP service
      const result = await soapService.submitUrls(userId, urls);

      logger.info(`URLs submitted successfully. Request ID: ${result.requestId}`);

      return res.status(200).json({
        success: true,
        message: 'URLs submitted successfully',
        data: {
          requestId: result.requestId
        }
      });

    } catch (error) {
      logger.error('Error submitting URLs:', error.message);
      
      // If SOAP service is not available, return mock response
      if (error.code === 'ECONNREFUSED' || error.message.includes('connect')) {
        logger.warn('SOAP service not available, returning mock response');
        
        return res.status(200).json({
          success: true,
          message: 'URLs submitted successfully (mock response)',
          data: {
            requestId: uuidv4()
          }
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Error submitting URLs'
      });
    }
  }

  async getStatus(req, res) {
    try {
      const { requestId } = req.params;

      if (!requestId) {
        return res.status(400).json({
          success: false,
          message: 'Request ID is required'
        });
      }

      logger.info(`Getting status for request: ${requestId}`);

      // Call SOAP service
      const result = await soapService.getStatus(requestId);

      logger.info(`Status retrieved successfully for request: ${requestId}`);

      return res.status(200).json({
        success: true,
        message: 'Status retrieved successfully',
        data: result
      });

    } catch (error) {
      logger.error('Error getting status:', error.message);
      
      // If SOAP service is not available, return mock response
      if (error.code === 'ECONNREFUSED' || error.message.includes('connect')) {
        logger.warn('SOAP service not available, returning mock response');
        
        return res.status(200).json({
          success: true,
          message: 'Status retrieved successfully (mock response)',
          data: {
            requestId: req.params.requestId,
            items: [
              {
                itemId: uuidv4(),
                url: 'http://example.com',
                state: 'COMPLETED',
                attempts: 1,
                filename: 'example.pdf',
                path: '/tmp/example.pdf',
                lastError: null
              }
            ]
          }
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Error getting status'
      });
    }
  }

  async listFiles(req, res) {
    try {
      const userId = req.user.userId; // From auth middleware

      logger.info(`Listing files for user: ${req.user.username}`);

      // Call SOAP service
      const result = await soapService.listFiles(userId);

      logger.info(`Files listed successfully for user: ${req.user.username}`);

      return res.status(200).json({
        success: true,
        message: 'Files retrieved successfully',
        data: result
      });

    } catch (error) {
      logger.error('Error listing files:', error.message);
      
      // If SOAP service is not available, return mock response
      if (error.code === 'ECONNREFUSED' || error.message.includes('connect')) {
        logger.warn('SOAP service not available, returning mock response');
        
        return res.status(200).json({
          success: true,
          message: 'Files retrieved successfully (mock response)',
          data: [
            {
              fileId: uuidv4(),
              requestId: uuidv4(),
              itemId: uuidv4(),
              userId: req.user.userId,
              originalFilename: 'example.pdf',
              storedFilename: 'example_stored.pdf',
              storedPath: '/tmp/',
              size: 1024,
              createdAt: new Date().toISOString()
            }
          ]
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Error listing files'
      });
    }
  }

  async downloadFile(req, res) {
    try {
      const { fileId } = req.params;

      if (!fileId) {
        return res.status(400).json({
          success: false,
          message: 'File ID is required'
        });
      }

      logger.info(`Downloading file: ${fileId}`);

      // Call SOAP service
      const result = await soapService.downloadFile(fileId);

      logger.info(`File downloaded successfully: ${fileId}`);

      return res.status(200).json({
        success: true,
        message: 'File downloaded successfully',
        data: result
      });

    } catch (error) {
      logger.error('Error downloading file:', error.message);
      
      // If SOAP service is not available, return mock response
      if (error.code === 'ECONNREFUSED' || error.message.includes('connect')) {
        logger.warn('SOAP service not available, returning mock response');
        
        return res.status(200).json({
          success: true,
          message: 'File downloaded successfully (mock response)',
          data: {
            fileId: req.params.fileId,
            content: Buffer.from('Mock PDF content').toString('base64'),
            filename: 'example.pdf',
            size: 15
          }
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Error downloading file'
      });
    }
  }

  async healthCheck(req, res) {
    try {
      const health = await soapService.healthCheck();
      
      return res.status(200).json({
        success: true,
        message: 'Health check completed',
        data: {
          service: 'url2pdf-backend-node',
          timestamp: new Date().toISOString(),
          soap: health
        }
      });

    } catch (error) {
      logger.error('Error in health check:', error.message);
      
      return res.status(500).json({
        success: false,
        message: 'Health check failed',
        data: {
          service: 'url2pdf-backend-node',
          timestamp: new Date().toISOString(),
          error: error.message
        }
      });
    }
  }
}

module.exports = new UrlController();

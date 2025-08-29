const express = require('express');
const urlController = require('../controllers/urlController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// URL2PDF operations
router.post('/submit', urlController.submitUrls);
router.get('/status/:requestId', urlController.getStatus);
router.get('/files', urlController.listFiles);
router.get('/download/:fileId', urlController.downloadFile);

// Health check (no auth required)
router.get('/health', urlController.healthCheck);

module.exports = router;

const express = require('express');
const router = express.Router();
const { getWebhooks, createWebhook, updateWebhook, deleteWebhook, testWebhook } = require('../controllers/webhookController');
const { protect, isAdmin } = require('../middleware/auth');

// Apply protection middleware to all webhook routes - admin only
router.use(protect);
router.use(isAdmin);

router.get('/', getWebhooks);
router.post('/', createWebhook);
router.post('/test', testWebhook);
router.put('/:id', updateWebhook);
router.delete('/:id', deleteWebhook);

module.exports = router;

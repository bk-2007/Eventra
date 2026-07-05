const express = require('express');
const router = express.Router();
const { inviteAdmin } = require('../controllers/adminController');
const { protect, isAdmin } = require('../middleware/auth');

router.post('/invite', protect, isAdmin, inviteAdmin);

module.exports = router;

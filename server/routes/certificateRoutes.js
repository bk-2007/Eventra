const express = require('express');
const router = express.Router();
const {
  generateCertificate,
  getOwnCertificates,
  getStudentCertificates,
  downloadCertificate,
} = require('../controllers/certificateController');
const { protect, isAdmin } = require('../middleware/auth');

router.post('/generate', protect, isAdmin, generateCertificate);
router.get('/me', protect, getOwnCertificates);
router.get('/:studentId', protect, isAdmin, getStudentCertificates);
router.get('/download/:id', protect, downloadCertificate);

module.exports = router;

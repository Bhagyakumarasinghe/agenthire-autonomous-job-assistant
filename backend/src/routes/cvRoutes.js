const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { uploadCv, analyzeCv } = require('../controllers/cvController');

const router = express.Router();

router.post('/upload-cv', authMiddleware, ...uploadCv);
router.post('/analyze-cv', authMiddleware, analyzeCv);

module.exports = router;

const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { generateCoverLetterHandler, trackApplications, updateApplication } = require('../controllers/applicationController');

const router = express.Router();

router.post('/generate-cover-letter', authMiddleware, generateCoverLetterHandler);
router.route('/track-applications').get(authMiddleware, trackApplications).post(authMiddleware, trackApplications);
router.patch('/track-applications/:id', authMiddleware, updateApplication);

module.exports = router;

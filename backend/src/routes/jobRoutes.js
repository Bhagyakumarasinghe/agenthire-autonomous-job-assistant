const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { matchJobs } = require('../controllers/jobController');

const router = express.Router();

router.post('/match-jobs', authMiddleware, matchJobs);

module.exports = router;

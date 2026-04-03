const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const CV = require('../models/CV');
const { logInfo } = require('../utils/logger');
const { upsertMatchedJobs } = require('../services/jobService');
const { scrapeLinkedInJobs } = require('../services/linkedinScraperService');
const { matchJobsForCv } = require('../agents/jobMatcherAgent');

const matchJobs = asyncHandler(async (req, res) => {
  const { cvId, jobs } = req.body;

  let cv = null;
  if (cvId) {
    cv = await CV.findOne({ _id: cvId, user: req.user.id });
    if (!cv) {
      throw new ApiError(404, 'CV not found');
    }
  } else {
    cv = await CV.findOne({ user: req.user.id }).sort({ createdAt: -1 });
    if (!cv) {
      throw new ApiError(404, 'Upload a CV before matching jobs');
    }
  }

  const candidateJobs = Array.isArray(jobs) && jobs.length > 0 ? jobs : await scrapeLinkedInJobs(cv.analysis || { rawText: cv.rawText });
  const matchedJobs = await matchJobsForCv({ ...cv.analysis, rawText: cv.rawText }, candidateJobs);
  const savedJobs = await upsertMatchedJobs(req.user.id, matchedJobs);

  logInfo('Jobs matched', { userId: req.user.id, count: matchedJobs.length });

  res.json({
    message: 'Job matching complete',
    jobs: savedJobs
  });
});

module.exports = { matchJobs };

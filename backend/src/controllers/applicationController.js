const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const CV = require('../models/CV');
const Job = require('../models/Job');
const { logInfo } = require('../utils/logger');
const { generateCoverLetter } = require('../agents/coverLetterGeneratorAgent');
const { generateFollowUpEmail, suggestExpectedSalary, generateApplicationAnswers } = require('../agents/applicationAssistantAgent');
const { getApplicationTracker, upsertApplication, updateApplicationStatus } = require('../services/applicationService');

const generateCoverLetterHandler = asyncHandler(async (req, res) => {
  const { cvId, jobId, job, questions = [] } = req.body;

  const cv = cvId
    ? await CV.findOne({ _id: cvId, user: req.user.id })
    : await CV.findOne({ user: req.user.id }).sort({ createdAt: -1 });

  if (!cv) {
    throw new ApiError(404, 'CV not found');
  }

  let jobRecord = null;
  if (jobId) {
    jobRecord = await Job.findOne({ _id: jobId, user: req.user.id });
  }

  const jobData = jobRecord || job || {};
  const cvInsights = cv.analysis && Object.keys(cv.analysis).length ? cv.analysis : { rawText: cv.rawText };
  const coverLetter = await generateCoverLetter({ cvInsights, job: jobData });
  const followUpEmail = await generateFollowUpEmail({ cvInsights, job: jobData });
  const expectedSalary = suggestExpectedSalary({ cvInsights, job: jobData });
  const applicationAnswers = await generateApplicationAnswers({ cvInsights, job: jobData, questions });

  logInfo('Cover letter package generated', { userId: req.user.id, jobTitle: jobData.title });

  res.json({
    message: 'Cover letter generated',
    coverLetter,
    followUpEmail,
    expectedSalary,
    applicationAnswers
  });
});

const trackApplications = asyncHandler(async (req, res) => {
  if (req.method === 'GET') {
    const applications = await getApplicationTracker(req.user.id);
    return res.json({ applications });
  }

  const application = await upsertApplication(req.user.id, req.body);
  return res.status(201).json({
    message: 'Application saved',
    application
  });
});

const updateApplication = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    throw new ApiError(400, 'Status is required');
  }

  const application = await updateApplicationStatus(req.user.id, id, status);
  if (!application) {
    throw new ApiError(404, 'Application not found');
  }

  res.json({
    message: 'Application status updated',
    application
  });
});

module.exports = { generateCoverLetterHandler, trackApplications, updateApplication };

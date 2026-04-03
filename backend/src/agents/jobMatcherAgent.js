const { matchJobAgainstCv } = require('../services/jobService');
const { logInfo } = require('../utils/logger');

async function matchJobsForCv(cvInsights, jobs = []) {
  logInfo('Job Matcher Agent started', { jobCount: jobs.length });
  return jobs.map((job) => matchJobAgainstCv(cvInsights, job));
}

module.exports = { matchJobsForCv };

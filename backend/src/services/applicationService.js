const Application = require('../models/Application');

async function getApplicationTracker(userId) {
  return Application.find({ user: userId }).populate('job').sort({ updatedAt: -1 });
}

async function upsertApplication(userId, payload) {
  const { jobId, title, company, status, coverLetter, followUpEmail, expectedSalary, notes, appliedAt } = payload;

  const application = await Application.findOneAndUpdate(
    { user: userId, job: jobId },
    {
      user: userId,
      job: jobId,
      title,
      company,
      status,
      coverLetter,
      followUpEmail,
      expectedSalary,
      notes,
      appliedAt: appliedAt ? new Date(appliedAt) : undefined
    },
    { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true }
  ).populate('job');

  return application;
}

async function updateApplicationStatus(userId, applicationId, status) {
  return Application.findOneAndUpdate(
    { _id: applicationId, user: userId },
    { status },
    { new: true, runValidators: true }
  ).populate('job');
}

module.exports = {
  getApplicationTracker,
  upsertApplication,
  updateApplicationStatus
};

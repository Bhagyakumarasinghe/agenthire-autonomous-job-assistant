const { generateText } = require('../services/aiService');
const { calculateExpectedSalary } = require('../services/jobService');
const { logInfo } = require('../utils/logger');

function buildFallbackFollowUpEmail({ job = {}, cvInsights = {} }) {
  return `Subject: Follow-up on ${job.title || 'the role'} application\n\nHello ${job.company || 'team'},\n\nI wanted to follow up on my application for the ${job.title || 'position'}. I remain very interested in the opportunity and believe my experience with ${(cvInsights.skills || []).slice(0, 3).join(', ') || 'relevant tools'} would be valuable to your team.\n\nThank you for your consideration.\n\nBest regards,\n${cvInsights.name || 'Candidate'}`;
}

async function generateFollowUpEmail({ cvInsights = {}, job = {} }) {
  logInfo('Application Assistant Agent: follow-up email', { title: job.title, company: job.company });

  const aiText = await generateText({
    systemPrompt: 'You are the Application Assistant Agent. Write a short professional follow-up email in plain text.',
    userPrompt: `Write a follow-up email for this candidate and role.\n\nCandidate summary:\n${cvInsights.summary || ''}\n\nJob title: ${job.title || ''}\nCompany: ${job.company || ''}\nJob description:\n${job.description || ''}`
  });

  return aiText || buildFallbackFollowUpEmail({ cvInsights, job });
}

function suggestExpectedSalary({ cvInsights = {}, job = {} }) {
  logInfo('Application Assistant Agent: salary suggestion', { title: job.title, company: job.company });
  return calculateExpectedSalary(cvInsights, job);
}

async function generateApplicationAnswers({ cvInsights = {}, job = {}, questions = [] }) {
  const aiText = await generateText({
    systemPrompt: 'You are the Application Assistant Agent. Answer job application questions with concise, honest responses.',
    userPrompt: `Candidate summary:\n${cvInsights.summary || ''}\n\nJob title: ${job.title || ''}\nCompany: ${job.company || ''}\nQuestions:\n${questions.map((question, index) => `${index + 1}. ${question}`).join('\n')}`
  });

  if (aiText) {
    return aiText;
  }

  return questions.map((question) => ({
    question,
    answer: `I would tailor my response to highlight my experience with ${(cvInsights.skills || []).slice(0, 2).join(', ') || 'relevant tools'} and how it supports the requirements of ${job.title || 'the role'}.`
  }));
}

module.exports = {
  generateFollowUpEmail,
  suggestExpectedSalary,
  generateApplicationAnswers
};

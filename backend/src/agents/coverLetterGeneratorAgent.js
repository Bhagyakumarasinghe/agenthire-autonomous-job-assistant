const { generateText } = require('../services/aiService');
const { logInfo } = require('../utils/logger');

function buildFallbackCoverLetter({ cvInsights = {}, job = {} }) {
  const topSkills = (cvInsights.skills || []).slice(0, 3).join(', ') || 'relevant technical experience';

  return `Dear Hiring Manager,\n\nI am excited to apply for the ${job.title || 'position'} role at ${job.company || 'your company'}. My background includes ${topSkills}, which aligns well with this opportunity.\n\nI would welcome the chance to contribute to your team and help deliver strong results. Thank you for your time and consideration.\n\nSincerely,\n${cvInsights.name || 'Candidate'}`;
}

async function generateCoverLetter({ cvInsights = {}, job = {} }) {
  logInfo('Cover Letter Generator Agent started', { title: job.title, company: job.company });

  const aiText = await generateText({
    systemPrompt: 'You are the Cover Letter Generator Agent. Write a concise, tailored, professional cover letter in plain text.',
    userPrompt: `CV summary:\n${cvInsights.summary || ''}\n\nSkills:\n${(cvInsights.skills || []).join(', ')}\n\nJob title: ${job.title || ''}\nCompany: ${job.company || ''}\nJob description:\n${job.description || ''}`
  });

  return aiText || buildFallbackCoverLetter({ cvInsights, job });
}

module.exports = { generateCoverLetter };

const { generateJson } = require('../services/aiService');
const { analyzeTextWithHeuristics } = require('../services/cvService');
const { logInfo } = require('../utils/logger');

async function analyzeCvText(rawText) {
  logInfo('CV Analyzer Agent started', { length: rawText.length });

  const aiResult = await generateJson({
    systemPrompt: 'You are the CV Analyzer Agent for a job application assistant. Return concise JSON with summary, skills, experience, strengths, and keywords.',
    userPrompt: `Analyze this CV text and return JSON only:\n\n${rawText.slice(0, 12000)}`
  });

  if (aiResult && typeof aiResult === 'object') {
    return {
      summary: aiResult.summary || '',
      skills: Array.isArray(aiResult.skills) ? aiResult.skills : [],
      experience: Array.isArray(aiResult.experience) ? aiResult.experience : [],
      strengths: Array.isArray(aiResult.strengths) ? aiResult.strengths : [],
      keywords: Array.isArray(aiResult.keywords) ? aiResult.keywords : []
    };
  }

  return analyzeTextWithHeuristics(rawText);
}

module.exports = { analyzeCvText };

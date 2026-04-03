const commonSkills = [
  'javascript',
  'typescript',
  'react',
  'node',
  'express',
  'mongodb',
  'mongoose',
  'python',
  'sql',
  'aws',
  'docker',
  'kubernetes',
  'graphql',
  'rest api',
  'api',
  'openai',
  'langchain',
  'playwright',
  'selenium',
  'testing',
  'html',
  'css'
];

function normalizeText(value = '') {
  return String(value).toLowerCase().replace(/\s+/g, ' ').trim();
}

function extractKeywords(text = '', limit = 12) {
  const normalized = normalizeText(text);
  const found = commonSkills.filter((skill) => normalized.includes(skill));
  const words = normalized
    .split(/[^a-z0-9+.#-]+/i)
    .filter(Boolean)
    .filter((word) => word.length > 3)
    .slice(0, limit);

  return [...new Set([...found, ...words])].slice(0, limit);
}

function scoreOverlap(cvKeywords = [], jobText = '') {
  const normalizedJob = normalizeText(jobText);
  const matches = cvKeywords.filter((keyword) => normalizedJob.includes(keyword));
  const score = cvKeywords.length ? Math.round((matches.length / cvKeywords.length) * 100) : 0;

  return {
    score: Math.min(score, 100),
    matched: matches,
    missing: cvKeywords.filter((keyword) => !matches.includes(keyword))
  };
}

function estimateExperienceLevel(text = '') {
  const normalized = normalizeText(text);
  const yearMatch = normalized.match(/(\d+)\+?\s+years?/);
  if (yearMatch) {
    return Number(yearMatch[1]);
  }

  if (normalized.includes('senior')) return 5;
  if (normalized.includes('mid')) return 3;
  if (normalized.includes('junior') || normalized.includes('entry')) return 1;
  return 2;
}

function summarizeText(text = '') {
  const sentences = String(text)
    .replace(/\s+/g, ' ')
    .split(/[.!?]/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  return sentences.slice(0, 3).join('. ') + (sentences.length > 0 ? '.' : '');
}

module.exports = {
  extractKeywords,
  scoreOverlap,
  estimateExperienceLevel,
  summarizeText,
  normalizeText
};

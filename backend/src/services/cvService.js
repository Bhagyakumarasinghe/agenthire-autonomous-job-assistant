const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const CV = require('../models/CV');
const { extractKeywords, summarizeText, estimateExperienceLevel } = require('../utils/text');

async function extractTextFromFile(file) {
  if (!file) {
    throw new Error('CV file is required');
  }

  const extension = path.extname(file.originalname).toLowerCase();

  if (extension === '.pdf' || file.mimetype === 'application/pdf') {
    const buffer = fs.readFileSync(file.path);
    const parsed = await pdfParse(buffer);
    return parsed.text || '';
  }

  if (extension === '.docx' || file.mimetype.includes('word')) {
    const buffer = fs.readFileSync(file.path);
    const parsed = await mammoth.extractRawText({ buffer });
    return parsed.value || '';
  }

  return fs.readFileSync(file.path, 'utf8');
}

function analyzeTextWithHeuristics(text = '') {
  const keywords = extractKeywords(text, 14);
  const experienceLevel = estimateExperienceLevel(text);
  const skills = keywords.slice(0, 8);
  const strengths = [
    skills.length ? `Strong experience with ${skills.slice(0, 3).join(', ')}` : 'Versatile technical background',
    experienceLevel >= 3 ? 'Hands-on delivery across multiple projects' : 'Fast learner with practical execution',
    'Adaptable communication and problem solving'
  ];

  return {
    summary: summarizeText(text) || 'CV uploaded successfully. Analysis available after AI review.',
    skills,
    experience: [
      `${experienceLevel}+ years of experience inferred from the CV`,
      'Project and role details captured from the uploaded document'
    ],
    strengths,
    keywords
  };
}

async function createCvRecord({ userId, file, rawText }) {
  return CV.create({
    user: userId,
    fileName: file.originalname,
    fileType: file.mimetype,
    filePath: file.path,
    rawText
  });
}

async function updateCvAnalysis(cvId, analysis) {
  return CV.findByIdAndUpdate(cvId, { analysis }, { new: true });
}

async function getCvById(cvId, userId) {
  return CV.findOne({ _id: cvId, user: userId });
}

module.exports = {
  extractTextFromFile,
  analyzeTextWithHeuristics,
  createCvRecord,
  updateCvAnalysis,
  getCvById
};

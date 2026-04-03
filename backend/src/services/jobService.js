const Job = require('../models/Job');
const { scoreOverlap, extractKeywords, estimateExperienceLevel } = require('../utils/text');

function createJobId(title, company) {
  return `${title}-${company}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function buildMockLinkedInJobs(cvInsights = {}) {
  const skills = cvInsights.skills?.length ? cvInsights.skills : ['React', 'Node.js', 'MongoDB'];
  const seedSkill = skills[0] || 'JavaScript';

  return [
    {
      jobId: createJobId('Full Stack Engineer', 'Atlas Labs'),
      title: `Full Stack Engineer - ${seedSkill} Focus`,
      company: 'Atlas Labs',
      location: 'Remote',
      source: 'linkedin-mock',
      description: `Build and ship production features using ${seedSkill}, React, Node.js, and MongoDB. Collaborate with product and design teams to deliver scalable web applications.`
    },
    {
      jobId: createJobId('AI Product Developer', 'Northstar AI'),
      title: 'AI Product Developer',
      company: 'Northstar AI',
      location: 'Hybrid',
      source: 'linkedin-mock',
      description: 'Design AI-powered product experiences, integrate OpenAI APIs, and automate repetitive workflows using agentic orchestration.'
    },
    {
      jobId: createJobId('Backend Developer', 'Cloud Harbor'),
      title: 'Backend Developer',
      company: 'Cloud Harbor',
      location: 'Remote',
      source: 'linkedin-mock',
      description: 'Create REST APIs with Express and MongoDB, implement authentication, and support reliable production services.'
    },
    {
      jobId: createJobId('Automation Engineer', 'Flow Works'),
      title: 'Automation Engineer',
      company: 'Flow Works',
      location: 'Remote',
      source: 'linkedin-mock',
      description: 'Develop browser automation and job workflow tooling using Playwright or Selenium with strong scripting and debugging skills.'
    },
    {
      jobId: createJobId('Frontend Engineer', 'BrightLine Studio'),
      title: 'Frontend Engineer',
      company: 'BrightLine Studio',
      location: 'On-site',
      source: 'linkedin-mock',
      description: 'Create polished React dashboards, reusable UI components, and engaging application experiences with strong attention to detail.'
    }
  ];
}

function calculateExpectedSalary(cvInsights = {}, job = {}) {
  const years = estimateExperienceLevel(cvInsights.summary || cvInsights.rawText || '');
  const base = 45000 + years * 8000;
  const premium = job.title?.toLowerCase().includes('ai') ? 7000 : 0;
  const upper = base + premium + 12000;
  return `$${base.toLocaleString()} - $${upper.toLocaleString()}`;
}

function matchJobAgainstCv(cvInsights = {}, job = {}) {
  const cvKeywords = cvInsights.keywords || extractKeywords(`${cvInsights.summary || ''} ${cvInsights.rawText || ''}`, 14);
  const overlap = scoreOverlap(cvKeywords, `${job.title || ''} ${job.description || ''}`);
  const bonus = job.description?.toLowerCase().includes('remote') ? 3 : 0;
  const score = Math.min(100, overlap.score + bonus + Math.min((cvInsights.skills || []).length * 2, 15));

  return {
    jobId: job.jobId,
    title: job.title,
    company: job.company,
    location: job.location,
    description: job.description,
    source: job.source || 'simulated-linkedin',
    matchScore: score,
    matchedSkills: overlap.matched,
    missingSkills: overlap.missing,
    expectedSalary: calculateExpectedSalary(cvInsights, job),
    reason: score >= 70 ? 'Strong skill overlap' : score >= 45 ? 'Moderate alignment' : 'Growth opportunity'
  };
}

async function upsertMatchedJobs(userId, matchedJobs) {
  const savedJobs = [];

  for (const job of matchedJobs) {
    const saved = await Job.findOneAndUpdate(
      { user: userId, jobId: job.jobId },
      {
        user: userId,
        jobId: job.jobId,
        title: job.title,
        company: job.company,
        location: job.location,
        description: job.description,
        source: job.source,
        matchScore: job.matchScore,
        expectedSalary: job.expectedSalary,
        status: 'saved'
      },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true }
    );

    savedJobs.push(saved);
  }

  return savedJobs;
}

async function listApplications(userId) {
  return Job.find({ user: userId }).sort({ matchScore: -1, updatedAt: -1 });
}

module.exports = {
  buildMockLinkedInJobs,
  matchJobAgainstCv,
  upsertMatchedJobs,
  listApplications,
  calculateExpectedSalary
};

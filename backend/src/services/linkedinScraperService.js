const { logInfo, logWarn } = require('../utils/logger');
const { buildMockLinkedInJobs } = require('./jobService');

async function scrapeLinkedInJobs(cvInsights = {}) {
  const query = (cvInsights.skills || []).slice(0, 3).join(', ') || 'software engineer';

  if (process.env.USE_PLAYWRIGHT !== 'true') {
    logInfo('LinkedIn scraper using mock data', { query });
    return buildMockLinkedInJobs(cvInsights);
  }

  try {
    const { chromium } = require('playwright');
    logInfo('LinkedIn scraper starting Playwright flow', { query });

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.linkedin.com/jobs/search', { waitUntil: 'domcontentloaded' });

    const jobs = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('li.scaffold-layout__list-item'));
      return cards.slice(0, 5).map((card, index) => ({
        jobId: `linkedin-${index}`,
        title: card.querySelector('h3')?.innerText || 'LinkedIn Role',
        company: card.querySelector('h4')?.innerText || 'LinkedIn Company',
        location: card.querySelector('.job-search-card__location')?.innerText || 'Remote',
        source: 'linkedin-playwright',
        description: card.innerText || 'Scraped from LinkedIn'
      }));
    });

    await browser.close();

    if (!jobs.length) {
      logWarn('LinkedIn scraper returned no jobs, falling back to mock data');
      return buildMockLinkedInJobs(cvInsights);
    }

    return jobs;
  } catch (error) {
    logWarn('LinkedIn scraper failed, using mock jobs instead', { message: error.message });
    return buildMockLinkedInJobs(cvInsights);
  }
}

module.exports = { scrapeLinkedInJobs };

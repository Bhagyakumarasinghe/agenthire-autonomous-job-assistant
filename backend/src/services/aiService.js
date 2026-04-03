const OpenAI = require('openai');
const { logWarn } = require('../utils/logger');

let cachedClient = null;

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  return cachedClient;
}

async function generateText({ systemPrompt, userPrompt, temperature = 0.3 }) {
  const client = getClient();
  if (!client) {
    return null;
  }

  try {
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      temperature,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    });

    return response.choices?.[0]?.message?.content?.trim() || null;
  } catch (error) {
    logWarn('OpenAI text generation failed', { message: error.message });
    return null;
  }
}

async function generateJson({ systemPrompt, userPrompt, temperature = 0.3 }) {
  const client = getClient();
  if (!client) {
    return null;
  }

  try {
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      temperature,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    });

    const content = response.choices?.[0]?.message?.content || '{}';
    return JSON.parse(content);
  } catch (error) {
    logWarn('OpenAI JSON generation failed', { message: error.message });
    return null;
  }
}

module.exports = { generateText, generateJson };

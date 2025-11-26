// src/services/openai.service.js
import { OpenAI } from 'openai';
import { openaiKey } from '../config/index.js';
const client = new OpenAI({ apiKey: openaiKey });

async function createEmbedding(text) {
  // Use embedding model
  const res = await client.embeddings.create({
    model: 'text-embedding-3-small',
    input: text
  });
  return res.data[0].embedding; // array of floats
}

async function generateText(prompt, maxTokens = 400) {
  const res = await client.responses.create({
    model: 'gpt-4o-mini', // or gpt-4o, choose as needed
    input: prompt,
    max_output_tokens: maxTokens
  });
  // Response shape can vary; adjust if needed
  const output = res.output?.[0]?.content?.[0]?.text || res.output?.[0]?.content?.[0]?.markdown || res.output?.[0]?.content?.[0]?.type === 'message' && res.output?.[0]?.content?.[0]?.text;
  return output || '';
}

export default {
  createEmbedding,
  generateText
};

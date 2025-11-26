// ...existing code...
import * as pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import prisma from '../db/prismaClient.js';
import openaiService from './openAIService.js';

async function extractTextFromBuffer(buffer, mimetype, originalname) {
  const lower = (originalname || '').toLowerCase();
  if (mimetype === 'application/pdf' || lower.endsWith('.pdf')) {
    const data = await pdfParse(buffer);
    return data.text;
  } else {
    // docx/doc
    const res = await mammoth.extractRawText({ buffer });
    return res.value;
  }
}

const CV_PARSE_PROMPT = `
Extract structured data from this CV text. Return JSON only with these fields:
{
  "skills": [strings],
  "experience": [{"title": "...", "company":"...", "start":"YYYY-MM", "end":"YYYY-MM or present", "description":"..."}],
  "education":[{"school":"", "degree":"", "start":"", "end":""}],
  "certifications":[strings],
  "summary": "short summary"
}
`;

async function processCVUpload({ userId, fileBuffer, mimetype, originalname }) {
  const raw = await extractTextFromBuffer(fileBuffer, mimetype, originalname);
  const prompt = `${CV_PARSE_PROMPT}\n\nCV TEXT:\n${raw}`;
  const parsedText = await openaiService.generateText(prompt, 700);
  let parsedJson;
  try {
    parsedJson = JSON.parse(parsedText);
  } catch (err) {
    parsedJson = { skills: [], experience: [], education: [], certifications: [], summary: '' };
  }

  const embeddingSource = (parsedJson.skills || []).join(', ') + '\n' + (parsedJson.summary || '');
  const emb = await openaiService.createEmbedding(embeddingSource);

  const profile = await prisma.userProfile.upsert({
    where: { userId },
    update: {
      rawCVText: raw,
      extractedData: parsedJson,
      embedding: emb
    },
    create: {
      userId,
      rawCVText: raw,
      extractedData: parsedJson,
      embedding: emb
    }
  });

  return profile;
}

export default { processCVUpload };

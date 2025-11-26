// ...existing code...
import openaiService from './openAIService.js';
import prisma from '../db/prismaClient.js';

async function generateCoverLetter({ userId, jobId }) {
  const user = await prisma.user.findUnique({ where: { id: userId }, include: { profile: true } });
  const job = await prisma.job.findUnique({ where: { id: jobId }});
  if (!user || !job) throw new Error('Missing user or job');

  const skills = (user.profile?.extractedData?.skills || []).join(', ');
  const summary = user.profile?.extractedData?.summary || '';
  const prompt = `
Write a professional, concise cover letter (about 3-4 short paragraphs) tailored to this job posting.

Job Title: ${job.title}
Company: ${job.company}
Job Description: ${job.description}

Candidate summary: ${summary}
Candidate skills: ${skills}

Make it persuasive, include 2-3 key accomplishments (if you don't have concrete ones, write them in generic but truthful language such as "increased X by Y"). Close with a call to action.

Return the cover letter only (no extra commentary).
`;

  const letter = await openaiService.generateText(prompt, 600);
  return letter;
}

export default { generateCoverLetter };
// src/services/jobs.service.js
import axios from 'axios';
import prisma from '../db/prismaClient.js';
import openaiService from './openAIService.js';
import { rapidApiKey } from '../config/index.js';

async function fetchJobsFromJSearch({ query = 'software engineer', location = '', num = 10 }) {
  // JSearch RapidAPI endpoint
  const url = 'https://jsearch.p.rapidapi.com/search';
  const res = await axios.get(url, {
    params: { query, location, page: '1', num },
    headers: {
      'X-RapidAPI-Key': rapidApiKey,
      'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
    }
  });
  return res.data.data || [];
}

async function ingestJobs(jobsArray) {
  // jobsArray contains objects from API; we standardize and store
  for (const j of jobsArray) {
    const title = j.job_title || j.title || 'Unknown';
    const company = j.employer_name || j.company || 'Unknown';
    const description = j.job_description || j.description || '';
    const url = j.job_apply_link || j.url || j.job_link || '';
    const location = j.job_city || j.location || '';
    const source = 'jsearch';

    // create embedding
    const emb = await openaiService.createEmbedding(description);

    // upsert job by URL (avoid duplicate)
    await prisma.job.upsert({
      where: { url },
      update: {
        title,
        company,
        description,
        location,
        embedding: emb,
        source
      },
      create: {
        title,
        company,
        description,
        location,
        url,
        embedding: emb,
        source
      }
    });
  }
}

async function matchJobsForUser(userId, topN = 20) {
  // load user profile embedding
  const profile = await prisma.userProfile.findUnique({ where: { userId } });
  if (!profile || !profile.embedding) return [];

  const userEmb = profile.embedding;
  const jobs = await prisma.job.findMany();
  const { cosineSimilarity } = require('../utils/similarity');

  const scored = jobs.map(job => {
    const jobEmb = job.embedding || [];
    const score = cosineSimilarity(userEmb, jobEmb);
    return { job, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // store top matches in Match table
  const top = scored.slice(0, topN);
  for (const s of top) {
    await prisma.match.upsert({
      where: { id: `${userId}-${s.job.id}` }, // composite-like unique key (we may need separate unique constraint)
      update: { score: s.score, createdAt: new Date() },
      create: { id: `${userId}-${s.job.id}`, userId, jobId: s.job.id, score: s.score }
    }).catch(() => {});
  }

  return top;
}

export default { fetchJobsFromJSearch, ingestJobs, matchJobsForUser };

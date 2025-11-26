// src/cron/jobFetcher.cron.js
import cron from 'node-cron';
import jobsService from '../services/jobService.js';
import { JOB_FETCH_CRON } from '../config/index.js';

const schedule = JOB_FETCH_CRON || '0 0 * * *'; // default midnight daily

cron.schedule(schedule, async () => {
  console.log('Running job fetcher cron...');
  try {
    // you can fetch different queries by industry; keep simple for MVP
    const queries = ['software engineer', 'front end developer', 'data scientist', 'product manager'];
    for (const q of queries) {
      const jobs = await jobsService.fetchJobsFromJSearch({ query: q, num: 20 });
      await jobsService.ingestJobs(jobs);
    }
    console.log('Job fetcher done');
  } catch (err) {
    console.error('Job fetcher error', err);
  }
});

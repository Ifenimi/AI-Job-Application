// src/controllers/jobs.controller.js
import jobsService from '../services/jobService.js';

async function fetchJobs(req, res) {
  try {
    const { query, location } = req.query;
    const jobs = await jobsService.fetchJobsFromJSearch({ query: query || 'software engineer', location: location || '' });
    await jobsService.ingestJobs(jobs);
    res.json({ ok: true, count: jobs.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, message: err.message });
  }
}

async function getMatches(req, res) {
  try {
    const userId = req.user.userId;
    const matched = await jobsService.matchJobsForUser(userId, 50);
    res.json({ ok: true, matches: matched });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, message: err.message });
  }
}

export default { fetchJobs, getMatches };

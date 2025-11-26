// src/routes/jobs.routes.js
import express from 'express';
const router = express.Router();
import auth from '../middlewares/authMiddleware.js';
import jobsCtrl from '../controllers/jobsController.js';

router.get('/fetch', auth, jobsCtrl.fetchJobs);
router.get('/matches', auth, jobsCtrl.getMatches);

export default router;

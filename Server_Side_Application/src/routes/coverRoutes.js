// src/routes/cover.routes.js
import express from 'express';
const router = express.Router();
import auth from '../middlewares/authMiddleware.js';
import coverCtrl from '../controllers/coverController.js';

router.post('/generate', auth, coverCtrl.createCoverLetter);

export default router;

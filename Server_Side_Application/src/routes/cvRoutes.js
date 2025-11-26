import express from 'express';
import upload from '../middlewares/multerMiddleware.js';
import auth from '../middlewares/authMiddleware.js';
import cvCtrl from '../controllers/cvController.js';

const router = express.Router();

router.post('/upload', auth, upload.single('cv'), cvCtrl.uploadCV);

export default router;
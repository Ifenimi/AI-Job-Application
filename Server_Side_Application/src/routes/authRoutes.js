// src/routes/auth.routes.js
import express from 'express';
const router = express.Router();
import authCtrl from '../controllers/authController.js';

router.post('/register', authCtrl.register);
router.post('/login', authCtrl.login);

export default router;

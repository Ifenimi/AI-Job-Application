// src/controllers/cv.controller.js
import cvService from '../services/cvService.js';

async function uploadCV(req, res) {
  try {
    const userId = req.user.userId;
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const profile = await cvService.processCVUpload({
      userId,
      fileBuffer: req.file.buffer,
      mimetype: req.file.mimetype,
      originalname: req.file.originalname
    });
    res.json({ ok: true, profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, message: err.message });
  }
}

export default { uploadCV };

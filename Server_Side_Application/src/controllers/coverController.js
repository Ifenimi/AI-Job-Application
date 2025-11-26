// src/controllers/cover.controller.js
import coverService from '../services/coverService.js';

async function createCoverLetter(req, res) {
  try {
    const userId = req.user.userId;
    const { jobId } = req.body;
    const letter = await coverService.generateCoverLetter({ userId, jobId });
    res.json({ ok: true, letter });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
}

export default { createCoverLetter };

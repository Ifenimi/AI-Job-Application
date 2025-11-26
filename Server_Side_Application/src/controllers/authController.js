// src/controllers/auth.controller.js
import authService from '../services/authService.js';

async function register(req, res) {
  try {
    const user = await authService.register(req.body);
    res.json({ ok: true, user });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
}

async function login(req, res) {
  try {
    const result = await authService.login(req.body);
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
}

export default { register, login };

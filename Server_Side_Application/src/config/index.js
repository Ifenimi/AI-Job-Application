// src/config/index.js
import dotenv from 'dotenv';
dotenv.config();

export const port = process.env.PORT;
export const jwtSecret = process.env.JWT_SECRET;
export const openaiKey = process.env.OPENAI_API_KEY;
export const rapidApiKey = process.env.RAPIDAPI_KEY;
export const sendgridKey = process.env.SENDGRID_API_KEY;
export const fromEmail = process.env.FROM_EMAIL;
export const JOB_FETCH_CRON = process.env.JOB_FETCH_CRON;

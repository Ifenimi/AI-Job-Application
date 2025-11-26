// src/services/email.service.js
import sgMail from '@sendgrid/mail';
const { sendgridKey, fromEmail } = require('../config');

sgMail.setApiKey(sendgridKey);

async function sendJobAlert({ to, subject, html }) {
  const msg = {
    to,
    from: fromEmail,
    subject,
    html
  };
  await sgMail.send(msg);
}

module.exports = { sendJobAlert };

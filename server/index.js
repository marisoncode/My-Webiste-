import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildAdminEmailHtml, buildVisitorAutoReplyHtml } from '../api/_emailTemplates.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const GMAIL_USER = process.env.GMAIL_USER || 'helloworldstudioacademy@gmail.com';
const GMAIL_APP_PASSWORD = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
const LOGO_PATH = path.resolve(__dirname, '../public/helloworld-logo.jpg');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_APP_PASSWORD
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Hello World Studio Mailer' });
});

app.post('/api/enquiry', async (req, res) => {
  const { name, email, phone, businessName, service, description, source } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ ok: false, error: 'Name and email are required.' });
  }

  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const logoAttachment = {
    filename: 'helloworld-logo.jpg',
    path: LOGO_PATH,
    cid: 'helloworldlogo'
  };

  try {
    await transporter.sendMail({
      from: `"Hello World Studio Enquiries" <${GMAIL_USER}>`,
      to: GMAIL_USER,
      replyTo: email,
      subject: `New Enquiry: ${service || 'General'} — from ${name}`,
      html: buildAdminEmailHtml({
        name,
        email,
        phone,
        businessName,
        service,
        description,
        source,
        submittedAt
      }),
      attachments: [logoAttachment]
    });

    await transporter.sendMail({
      from: `"Hello World Studio" <${GMAIL_USER}>`,
      to: email,
      subject: 'Thank you for your enquiry — Hello World Studio',
      html: buildVisitorAutoReplyHtml({
        name,
        service,
        source,
        submittedAt,
        studioEmail: GMAIL_USER
      }),
      attachments: [logoAttachment]
    });

    res.json({ ok: true, message: 'Enquiry sent! Please check your email for confirmation.' });
  } catch (err) {
    console.error('Mail error:', err);
    res.status(500).json({ ok: false, error: 'Failed to send email. Please try again or contact us on WhatsApp.' });
  }
});

app.listen(PORT, () => {
  console.log(`Hello World Studio Mail Server listening on http://localhost:${PORT}`);
});

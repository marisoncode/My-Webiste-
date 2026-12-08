import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildAdminEmailHtml, buildVisitorAutoReplyHtml } from './_emailTemplates.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { name, email, phone, businessName, service, description, source } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ ok: false, error: 'Name and email are required.' });
  }

  const GMAIL_USER = process.env.GMAIL_USER || 'helloworldstudioacademy@gmail.com';
  const GMAIL_APP_PASSWORD = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (!GMAIL_APP_PASSWORD) {
    return res.status(500).json({ ok: false, error: 'Email service is not configured on the server.' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD }
  });

  const logoPath = path.resolve(__dirname, '../public/helloworld-logo.jpg');
  const logoAttachment = {
    filename: 'helloworld-logo.jpg',
    path: logoPath,
    cid: 'helloworldlogo'
  };

  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short'
  });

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

    return res.status(200).json({ ok: true, message: 'Enquiry sent! Please check your email for confirmation.' });
  } catch (err) {
    console.error('Mail error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Failed to send email.' });
  }
}

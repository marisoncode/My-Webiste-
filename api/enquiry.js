import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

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
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8" />
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap');
              body, div, p, h1, h2, a, span { font-family: 'Poppins', 'Segoe UI', Arial, sans-serif !important; }
            </style>
          </head>
          <body style="margin:0;padding:0;background:#eefbee;font-family:'Poppins','Segoe UI',Arial,sans-serif;">
            <div style="font-family:'Poppins','Segoe UI',Arial,sans-serif;background:#eefbee;padding:24px;">
          <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:20px;overflow:hidden;border:1px solid #adebad;">
            <div style="background:#07292B;padding:24px 28px;color:#fff;display:flex;align-items:center;">
              <img src="cid:helloworldlogo" alt="Hello World Studio" width="52" height="52" style="border-radius:12px;background:#fff;padding:4px;border:2px solid #3ec740;vertical-align:middle;" />
              <div style="display:inline-block;vertical-align:middle;margin-left:14px;">
                <div style="font-size:20px;font-weight:800;">Hello World Studio</div>
                <div style="font-size:12px;color:#76dc78;">New Enquiry • ${escapeHtml(source || 'Website')}</div>
              </div>
            </div>
            <div style="padding:24px 28px;color:#0f172a;">
              <p style="margin:0 0 16px;font-size:14px;color:#475569;">Received on ${escapeHtml(submittedAt)}</p>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
              ${businessName ? `<p><strong>Business / Batch:</strong> ${escapeHtml(businessName)}</p>` : ''}
              <p><strong>Service / Course:</strong> ${escapeHtml(service || 'General Enquiry')}</p>
              <p><strong>Details:</strong><br/>${escapeHtml(description || 'No additional notes.').replace(/\n/g, '<br/>')}</p>
            </div>
          </div>
          </body>
        </html>`,
      attachments: [logoAttachment]
    });

    await transporter.sendMail({
      from: `"Hello World Studio" <${GMAIL_USER}>`,
      to: email,
      subject: 'Thank you for your enquiry — Hello World Studio',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8" />
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap');
              body, div, p, h1, h2, a, span { font-family: 'Poppins', 'Segoe UI', Arial, sans-serif !important; }
            </style>
          </head>
          <body style="margin:0;padding:0;background:#eefbee;font-family:'Poppins','Segoe UI',Arial,sans-serif;">
            <div style="font-family:'Poppins','Segoe UI',Arial,sans-serif;background:#eefbee;padding:28px;">
          <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:22px;overflow:hidden;border:2px solid #76dc78;text-align:center;">
            <div style="background:#07292B;padding:30px 24px;color:#fff;">
              <img src="cid:helloworldlogo" alt="Hello World Studio" width="68" height="68" style="border-radius:16px;background:#fff;padding:6px;border:3px solid #3ec740;margin-bottom:10px;" />
              <div style="font-size:22px;font-weight:900;">Hello World Studio</div>
              <div style="font-size:13px;color:#76dc78;">Learn it. Build it. Launch it.</div>
            </div>
            <div style="padding:28px;">
              <h2 style="margin:0 0 10px;font-size:22px;color:#0f172a;">Thank You for Your Enquiry, ${escapeHtml(name)}!</h2>
              <p style="margin:0 0 20px;font-size:15px;color:#475569;line-height:1.6;">
                We received your enquiry for <strong style="color:#07292B;">${escapeHtml(service || 'Hello World Studio')}</strong>. Our team member will contact you shortly.
              </p>
              <a href="https://wa.me/919342331802" style="display:inline-block;background:#25A727;color:#fff;font-size:14px;font-weight:800;text-decoration:none;padding:12px 26px;border-radius:999px;">
                Chat on WhatsApp →
              </a>
            </div>
          </div>
          </body>
        </html>`,
      attachments: [logoAttachment]
    });

    return res.status(200).json({ ok: true, message: 'Enquiry sent! Please check your email for confirmation.' });
  } catch (err) {
    console.error('Mail error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Failed to send email.' });
  }
}

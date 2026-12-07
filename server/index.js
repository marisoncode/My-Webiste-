import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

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

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

function buildAdminEmailHtml({ name, email, phone, businessName, service, description, source, submittedAt }) {
  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap');
        body, table, td, div, p, h1, h2, a, span { font-family: 'Poppins', 'Segoe UI', Arial, sans-serif !important; }
      </style>
    </head>
    <body style="margin:0;padding:0;background-color:#eefbee;font-family:'Poppins','Segoe UI',Arial,sans-serif;color:#0f172a;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;background-color:#eefbee;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #adebad;box-shadow:0 12px 30px rgba(7, 41, 43,0.12);">
              <tr>
                <td style="background-color:#07292B;padding:28px 32px;text-align:left;">
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                    <tr>
                      <td width="64" valign="middle">
                        <img src="cid:helloworldlogo" alt="Hello World Studio" width="54" height="54" style="display:block;border-radius:14px;background:#ffffff;padding:4px;border:2px solid #3ec740;" />
                      </td>
                      <td valign="middle" style="padding-left:14px;">
                        <div style="font-size:20px;font-weight:800;color:#ffffff;letter-spacing:-0.3px;">Hello World Studio</div>
                        <div style="font-size:12px;font-weight:700;color:#76dc78;margin-top:2px;">New Website / Academy Enquiry</div>
                      </td>
                      <td align="right" valign="middle">
                        <span style="display:inline-block;background-color:#25A727;color:#ffffff;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.8px;padding:6px 12px;border-radius:999px;">New Lead</span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding:28px 32px;">
                  <h2 style="margin:0 0 8px 0;font-size:20px;font-weight:800;color:#07292B;">Enquiry Details Received</h2>
                  <p style="margin:0 0 20px 0;font-size:14px;color:#475569;line-height:1.5;">
                    A visitor submitted an enquiry from <strong>${escapeHtml(source || 'Website Contact Form')}</strong> on ${escapeHtml(submittedAt)}.
                  </p>
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
                    <tr>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;width:36%;font-size:12px;font-weight:700;text-transform:uppercase;color:#07292B;">Name</td>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:600;color:#0f172a;">${escapeHtml(name)}</td>
                    </tr>
                    <tr>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;text-transform:uppercase;color:#07292B;">Email</td>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#19A12B;font-weight:600;">
                        <a href="mailto:${escapeHtml(email)}" style="color:#19A12B;text-decoration:none;">${escapeHtml(email)}</a>
                      </td>
                    </tr>
                    ${phone ? `
                    <tr>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;text-transform:uppercase;color:#07292B;">Phone / WhatsApp</td>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#0f172a;">${escapeHtml(phone)}</td>
                    </tr>` : ''}
                    ${businessName ? `
                    <tr>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;text-transform:uppercase;color:#07292B;">Business / Batch</td>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#0f172a;">${escapeHtml(businessName)}</td>
                    </tr>` : ''}
                    <tr>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;text-transform:uppercase;color:#07292B;">Service / Course</td>
                      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:700;color:#07292B;">${escapeHtml(service || 'General Enquiry')}</td>
                    </tr>
                    <tr>
                      <td style="padding:12px 16px;vertical-align:top;font-size:12px;font-weight:700;text-transform:uppercase;color:#07292B;">Message / Notes</td>
                      <td style="padding:12px 16px;font-size:14px;color:#334155;line-height:1.6;">${escapeHtml(description || 'No additional notes provided.').replace(/\n/g, '<br/>')}</td>
                    </tr>
                  </table>
                  <div style="margin-top:24px;text-align:center;">
                    <a href="mailto:${escapeHtml(email)}?subject=Re:%20Your%20Enquiry%20at%20Hello%20World%20Studio" style="display:inline-block;background-color:#25A727;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;padding:13px 28px;border-radius:999px;">
                      Reply to ${escapeHtml(name)} →
                    </a>
                  </div>
                </td>
              </tr>
              <tr>
                <td style="background:#f8fafc;padding:16px 32px;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;">
                  Hello World Studio • Learn it. Build it. Launch it. • Puducherry &amp; Online
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}

function buildVisitorAutoReplyHtml({ name, service }) {
  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap');
        body, table, td, div, p, h1, h2, a, span { font-family: 'Poppins', 'Segoe UI', Arial, sans-serif !important; }
      </style>
    </head>
    <body style="margin:0;padding:0;background-color:#eefbee;font-family:'Poppins','Segoe UI',Arial,sans-serif;color:#0f172a;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:36px 16px;background-color:#eefbee;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background:#ffffff;border-radius:24px;overflow:hidden;border:2px solid #76dc78;box-shadow:0 16px 36px rgba(7, 41, 43,0.16);">
              <tr>
                <td align="center" style="background-color:#07292B;padding:34px 28px;">
                  <img src="cid:helloworldlogo" alt="Hello World Studio" width="72" height="72" style="display:block;margin:0 auto 14px auto;border-radius:18px;background:#ffffff;padding:6px;border:3px solid #3ec740;box-shadow:0 8px 20px rgba(0,0,0,0.2);" />
                  <div style="font-size:22px;font-weight:900;color:#ffffff;letter-spacing:-0.4px;">Hello World Studio</div>
                  <div style="font-size:13px;font-weight:700;color:#76dc78;margin-top:4px;">Learn it. Build it. Launch it.</div>
                </td>
              </tr>
              <tr>
                <td style="padding:32px 32px 28px 32px;text-align:center;">
                  <span style="display:inline-block;background-color:#d6f5d6;color:#07292B;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:1px;padding:6px 14px;border-radius:999px;margin-bottom:14px;">
                    Enquiry Confirmed
                  </span>
                  <h1 style="margin:0 0 12px 0;font-size:24px;font-weight:900;color:#0f172a;line-height:1.25;">
                    Thank You for Your Enquiry, ${escapeHtml(name)}!
                  </h1>
                  <p style="margin:0 0 22px 0;font-size:15px;color:#475569;line-height:1.65;">
                    We have received your message regarding <strong style="color:#07292B;">${escapeHtml(service || 'Hello World Studio')}</strong>. Our team member will review your details and contact you shortly.
                  </p>
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eefbee;border:1px solid #adebad;border-radius:16px;margin-bottom:24px;">
                    <tr>
                      <td style="padding:18px 20px;text-align:left;">
                        <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:#19A12B;margin-bottom:6px;">Need Faster Response?</div>
                        <div style="font-size:14px;color:#1e293b;line-height:1.6;">
                          You can also reach us directly on WhatsApp at <strong>+91 93423 31802</strong> or reply directly to this email.
                        </div>
                      </td>
                    </tr>
                  </table>
                  <a href="https://wa.me/919342331802" style="display:inline-block;background-color:#25A727;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;padding:14px 30px;border-radius:999px;">
                    Chat on WhatsApp →
                  </a>
                </td>
              </tr>
              <tr>
                <td style="background:#f8fafc;padding:18px 28px;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;line-height:1.5;">
                  © ${new Date().getFullYear()} Hello World Studio • Puducherry &amp; Online<br/>
                  <a href="mailto:${escapeHtml(GMAIL_USER)}" style="color:#19A12B;text-decoration:none;font-weight:600;">${escapeHtml(GMAIL_USER)}</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}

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
    filename: 'helloworld-icon.png',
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
      html: buildVisitorAutoReplyHtml({ name, service }),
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

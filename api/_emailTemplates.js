export const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const ACADEMY_KEYWORDS = [
  'frontend',
  'javascript',
  'react',
  'python',
  'fastapi',
  'gen ai',
  'genai',
  'class',
  'course',
  'academy'
];

const isAcademyEnquiry = (service = '', source = '') => {
  const combined = `${service} ${source}`.toLowerCase();
  return ACADEMY_KEYWORDS.some((kw) => combined.includes(kw));
};

const normalizePhoneDigits = (phone = '') => {
  const digits = String(phone).replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  return digits;
};

export function buildAdminEmailHtml({
  name,
  email,
  phone,
  businessName,
  service,
  description,
  source,
  submittedAt
}) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeBusiness = escapeHtml(businessName);
  const safeService = escapeHtml(service || 'General Enquiry');
  const safeSource = escapeHtml(source || 'Website Contact Form');
  const safeDate = escapeHtml(submittedAt);
  const safeDescription = escapeHtml(description || 'No additional notes provided.').replace(/\n/g, '<br/>');

  const phoneDigits = normalizePhoneDigits(phone);
  const whatsappReplyUrl = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
        `Hi ${name}! Thanks for contacting Hello World Studio regarding ${service || 'your enquiry'}.`
      )}`
    : 'https://wa.me/919342331802';

  const isAcademy = isAcademyEnquiry(service, source);
  const leadTypeLabel = isAcademy ? 'Academy Class Lead' : 'Web Studio Lead';

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Enquiry — Hello World Studio</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
      body, table, td, th, div, p, h1, h2, h3, a, span {
        font-family: 'Poppins', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important;
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background-color:#eaf7f0;color:#0f172a;font-family:'Poppins','Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      New ${safeService} enquiry from ${safeName} (${safeSource}).
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#eaf7f0;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#ffffff;border-radius:24px;overflow:hidden;border:1px solid #cde8d7;box-shadow:0 16px 40px rgba(7,41,43,0.12);">
            <!-- Top Accent Bar -->
            <tr>
              <td style="height:5px;background-color:#25A727;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <!-- Brand Header -->
            <tr>
              <td style="background-color:#07292B;padding:26px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td width="66" valign="middle">
                      <img src="cid:helloworldlogo" alt="Hello World Studio" width="58" height="58" style="display:block;width:58px;height:58px;border-radius:50%;object-fit:cover;background:#ffffff;padding:3px;border:3px solid #25A727;" />
                    </td>
                    <td valign="middle" style="padding-left:14px;">
                      <div style="font-size:20px;font-weight:800;color:#ffffff;letter-spacing:-0.3px;line-height:1.2;">
                        Hello World Studio
                      </div>
                      <div style="font-size:12px;font-weight:600;color:#76dc78;margin-top:3px;">
                        Learn it. Build it. Launch it.
                      </div>
                    </td>
                    <td align="right" valign="middle">
                      <span style="display:inline-block;background-color:#25A727;color:#ffffff;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.8px;padding:7px 14px;border-radius:999px;">
                        ${leadTypeLabel}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Highlight Banner -->
            <tr>
              <td style="background-color:#f4fbf6;padding:18px 32px;border-bottom:1px solid #d9efe0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td valign="middle">
                      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.8px;color:#19A12B;">
                        Incoming Website Enquiry
                      </div>
                      <div style="font-size:18px;font-weight:800;color:#07292B;margin-top:2px;">
                        ${safeName} — ${safeService}
                      </div>
                    </td>
                    <td align="right" valign="middle" style="font-size:12px;font-weight:600;color:#52686A;">
                      ${safeDate}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Details Table -->
            <tr>
              <td style="padding:28px 32px;">
                <p style="margin:0 0 18px 0;font-size:14px;color:#475569;line-height:1.6;">
                  Submitted via <strong style="color:#07292B;">${safeSource}</strong>. Review the details below and reply directly or start a WhatsApp chat.
                </p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #d9efe0;border-radius:16px;overflow:hidden;">
                  <tr>
                    <td style="padding:13px 18px;background-color:#f8fcfa;border-bottom:1px solid #e2f2e7;width:36%;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:#07292B;">
                      Full Name
                    </td>
                    <td style="padding:13px 18px;background-color:#ffffff;border-bottom:1px solid #e2f2e7;font-size:14px;font-weight:700;color:#0f172a;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:13px 18px;background-color:#f8fcfa;border-bottom:1px solid #e2f2e7;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:#07292B;">
                      Email Address
                    </td>
                    <td style="padding:13px 18px;background-color:#ffffff;border-bottom:1px solid #e2f2e7;font-size:14px;font-weight:600;">
                      <a href="mailto:${safeEmail}" style="color:#19A12B;text-decoration:none;">${safeEmail}</a>
                    </td>
                  </tr>
                  ${
                    phone
                      ? `<tr>
                    <td style="padding:13px 18px;background-color:#f8fcfa;border-bottom:1px solid #e2f2e7;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:#07292B;">
                      Phone / WhatsApp
                    </td>
                    <td style="padding:13px 18px;background-color:#ffffff;border-bottom:1px solid #e2f2e7;font-size:14px;font-weight:700;color:#0f172a;">
                      <a href="tel:${safePhone}" style="color:#07292B;text-decoration:none;">${safePhone}</a>
                    </td>
                  </tr>`
                      : ''
                  }
                  ${
                    businessName
                      ? `<tr>
                    <td style="padding:13px 18px;background-color:#f8fcfa;border-bottom:1px solid #e2f2e7;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:#07292B;">
                      ${isAcademy ? 'Preferred Batch' : 'Business / Brand'}
                    </td>
                    <td style="padding:13px 18px;background-color:#ffffff;border-bottom:1px solid #e2f2e7;font-size:14px;font-weight:600;color:#0f172a;">
                      ${safeBusiness}
                    </td>
                  </tr>`
                      : ''
                  }
                  <tr>
                    <td style="padding:13px 18px;background-color:#f8fcfa;border-bottom:1px solid #e2f2e7;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:#07292B;">
                      ${isAcademy ? 'Course Selected' : 'Service Needed'}
                    </td>
                    <td style="padding:13px 18px;background-color:#ffffff;border-bottom:1px solid #e2f2e7;font-size:14px;">
                      <span style="display:inline-block;background-color:#eaf7f0;border:1px solid #adebad;color:#07292B;font-weight:800;font-size:13px;padding:4px 12px;border-radius:999px;">
                        ${safeService}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td valign="top" style="padding:14px 18px;background-color:#f8fcfa;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:#07292B;">
                      Details / Notes
                    </td>
                    <td style="padding:14px 18px;background-color:#ffffff;font-size:14px;color:#334155;line-height:1.65;">
                      ${safeDescription}
                    </td>
                  </tr>
                </table>

                <!-- Dual Action Buttons -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:26px;">
                  <tr>
                    <td align="center">
                      <a href="mailto:${safeEmail}?subject=${encodeURIComponent(
                        `Re: Your ${service || 'Hello World Studio'} Enquiry`
                      )}" style="display:inline-block;background-color:#25A727;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;padding:13px 26px;border-radius:999px;margin:4px 6px;">
                        Reply via Email →
                      </a>
                      <a href="${whatsappReplyUrl}" style="display:inline-block;background-color:#07292B;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;padding:13px 26px;border-radius:999px;margin:4px 6px;">
                        Message on WhatsApp →
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#f8fcfa;padding:18px 32px;border-top:1px solid #e2f2e7;text-align:center;font-size:12px;color:#52686A;line-height:1.6;">
                <strong style="color:#07292B;">Hello World Studio</strong> • Marison M • Puducherry &amp; Online Worldwide<br/>
                +91 93423 31802 • helloworldstudioacademy@gmail.com
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildVisitorAutoReplyHtml({ name, service, source, submittedAt, studioEmail }) {
  const safeName = escapeHtml(name);
  const safeService = escapeHtml(service || 'Hello World Studio');
  const safeDate = escapeHtml(
    submittedAt ||
      new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'short'
      })
  );
  const contactEmail = escapeHtml(studioEmail || 'helloworldstudioacademy@gmail.com');
  const isAcademy = isAcademyEnquiry(service, source);

  const whatsappUrl = `https://wa.me/919342331802?text=${encodeURIComponent(
    `Hi Hello World Studio! I just submitted an enquiry for ${service || 'your services'} (${name}).`
  )}`;

  const stepThreeDesc = isAcademy
    ? 'Attend your free live online demo session and start coding with mentor guidance.'
    : 'Kick off your custom website design, SEO & Google Maps setup — launching in 48–72 hours.';

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Thank You for Your Enquiry — Hello World Studio</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
      body, table, td, th, div, p, h1, h2, h3, a, span {
        font-family: 'Poppins', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important;
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background-color:#eaf7f0;color:#0f172a;font-family:'Poppins','Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      Thank you ${safeName}! We received your enquiry for ${safeService} and will reply shortly.
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#eaf7f0;padding:34px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border-radius:24px;overflow:hidden;border:1px solid #cde8d7;box-shadow:0 18px 44px rgba(7,41,43,0.14);">
            <!-- Top Accent Bar -->
            <tr>
              <td style="height:5px;background-color:#25A727;font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Centered Brand Header -->
            <tr>
              <td align="center" style="background-color:#07292B;padding:34px 28px 30px 28px;">
                <img src="cid:helloworldlogo" alt="Hello World Studio" width="76" height="76" style="display:block;width:76px;height:76px;margin:0 auto 14px auto;border-radius:50%;object-fit:cover;background:#ffffff;padding:4px;border:3px solid #25A727;box-shadow:0 8px 22px rgba(0,0,0,0.25);" />
                <div style="font-size:23px;font-weight:900;color:#ffffff;letter-spacing:-0.4px;line-height:1.2;">
                  Hello World Studio
                </div>
                <div style="font-size:13px;font-weight:600;color:#76dc78;margin-top:4px;letter-spacing:0.2px;">
                  Learn it. Build it. Launch it.
                </div>
              </td>
            </tr>

            <!-- Main Greeting & Confirmation -->
            <tr>
              <td style="padding:32px 32px 26px 32px;text-align:center;">
                <span style="display:inline-block;background-color:#eaf7f0;border:1px solid #adebad;color:#19A12B;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1px;padding:6px 14px;border-radius:999px;margin-bottom:14px;">
                  ✓ Enquiry Confirmed
                </span>
                <h1 style="margin:0 0 12px 0;font-size:24px;font-weight:800;color:#07292B;line-height:1.25;">
                  Thank You, ${safeName}!
                </h1>
                <p style="margin:0 0 22px 0;font-size:14.5px;color:#475569;line-height:1.7;">
                  We have received your enquiry for <strong style="color:#07292B;">${safeService}</strong>.
                  ${
                    isAcademy
                      ? 'Our lead mentor will review your learning goals and share upcoming live online batch timings & syllabus details shortly.'
                      : 'Our studio team will review your requirements and reach out shortly with a tailored plan and timeline.'
                  }
                </p>

                <!-- Enquiry Snapshot Card -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f6fcf7;border:1px solid #cde8d7;border-radius:16px;margin-bottom:24px;text-align:left;">
                  <tr>
                    <td style="padding:16px 20px;">
                      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.8px;color:#19A12B;margin-bottom:10px;">
                        Your Enquiry Summary
                      </div>
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                        <tr>
                          <td style="padding:4px 0;font-size:13px;font-weight:600;color:#52686A;width:40%;">Selected Track</td>
                          <td style="padding:4px 0;font-size:13.5px;font-weight:800;color:#07292B;">${safeService}</td>
                        </tr>
                        <tr>
                          <td style="padding:4px 0;font-size:13px;font-weight:600;color:#52686A;">Submitted On</td>
                          <td style="padding:4px 0;font-size:13px;font-weight:600;color:#0f172a;">${safeDate}</td>
                        </tr>
                        <tr>
                          <td style="padding:4px 0;font-size:13px;font-weight:600;color:#52686A;">Expected Reply</td>
                          <td style="padding:4px 0;font-size:13px;font-weight:700;color:#19A12B;">Within 2 Hours</td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>

                <!-- What Happens Next -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="text-align:left;margin-bottom:26px;">
                  <tr>
                    <td style="padding-bottom:10px;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.8px;color:#07292B;">
                      What Happens Next
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;border-bottom:1px solid #eef5f0;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                        <tr>
                          <td width="34" valign="top">
                            <span style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;border-radius:8px;background-color:#07292B;color:#76dc78;font-size:11px;font-weight:800;">01</span>
                          </td>
                          <td style="font-size:13px;color:#334155;line-height:1.5;">
                            <strong style="color:#07292B;">Quick Review</strong> — Marison M reviews your enquiry details personally.
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;border-bottom:1px solid #eef5f0;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                        <tr>
                          <td width="34" valign="top">
                            <span style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;border-radius:8px;background-color:#07292B;color:#76dc78;font-size:11px;font-weight:800;">02</span>
                          </td>
                          <td style="font-size:13px;color:#334155;line-height:1.5;">
                            <strong style="color:#07292B;">Direct Connect</strong> — We message or call you on WhatsApp / email.
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                        <tr>
                          <td width="34" valign="top">
                            <span style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;border-radius:8px;background-color:#25A727;color:#ffffff;font-size:11px;font-weight:800;">03</span>
                          </td>
                          <td style="font-size:13px;color:#334155;line-height:1.5;">
                            <strong style="color:#07292B;">Action Plan</strong> — ${stepThreeDesc}
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>

                <!-- Action CTA Buttons -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td align="center">
                      <a href="${whatsappUrl}" style="display:inline-block;background-color:#25A727;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;padding:14px 28px;border-radius:999px;margin:4px 6px;">
                        Chat on WhatsApp →
                      </a>
                      <a href="tel:+919342331802" style="display:inline-block;background-color:#07292B;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;padding:14px 24px;border-radius:999px;margin:4px 6px;">
                        Call +91 93423 31802
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Signature & Footer -->
            <tr>
              <td style="background-color:#f8fcfa;padding:20px 28px;border-top:1px solid #e2f2e7;text-align:center;font-size:12px;color:#52686A;line-height:1.65;">
                <div style="font-weight:800;color:#07292B;font-size:13px;margin-bottom:2px;">
                  Marison M • Technical Trainer &amp; Developer
                </div>
                <div>
                  © ${new Date().getFullYear()} Hello World Studio • Puducherry &amp; Online Worldwide
                </div>
                <div style="margin-top:4px;">
                  <a href="mailto:${contactEmail}" style="color:#19A12B;text-decoration:none;font-weight:700;">${contactEmail}</a>
                  &nbsp;•&nbsp;
                  <a href="https://wa.me/919342331802" style="color:#07292B;text-decoration:none;font-weight:700;">+91 93423 31802</a>
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

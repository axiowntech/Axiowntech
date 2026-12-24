import { Resend } from "resend";

const LIMITS = { name: 100, email: 200, phone: 20, state: 60, service: 100 };
const MAX_BODY = 10_000;

// Best-effort limit: 5 messages per visitor every 10 minutes.
// Memory is per server instance, so pair it with a firewall rule on the host.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  if (recent.size > 5000) {
    for (const [key, times] of recent) {
      if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
    }
  }
  const times = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  times.push(now);
  recent.set(ip, times);
  return false;
}

const escapeHtml = (value) =>
  value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

const reply = (status, message) =>
  Response.json({ success: status === 200, message }, { status });

export async function POST(request) {
  // Only accept submissions sent from this website
  const origin = request.headers.get("origin");
  if (origin) {
    let originHost = null;
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== request.headers.get("host")) {
      return reply(403, "Please send your request from our website.");
    }
  }

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return reply(413, "Your message is too long.");
    body = JSON.parse(text);
  } catch {
    return reply(400, "Please check the form and try again.");
  }
  if (!body || typeof body !== "object") {
    return reply(400, "Please check the form and try again.");
  }

  // Hidden field that people never see; bots tend to fill it in
  if (body.company_website) return reply(400, "Please check the form and try again.");

  const fields = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = body[key];
    if (typeof value !== "string" || !value.trim()) {
      return reply(400, "All fields are required.");
    }
    // Collapse line breaks and control characters
    const clean = value.replace(/[\u0000-\u001f\u007f\s]+/g, " ").trim();
    if (clean.length > max) return reply(400, "One of the fields is too long.");
    fields[key] = clean;
  }

  if (!/^[^\s@<>"(),;:]+@[^\s@<>"(),;:]+\.[^\s@<>"(),;:]{2,}$/.test(fields.email)) {
    return reply(400, "Please enter a valid email address.");
  }
  if (!/^\+?[\d\s().-]+$/.test(fields.phone) || fields.phone.replace(/\D/g, "").length < 7) {
    return reply(400, "Please enter a valid contact number.");
  }

  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown";
  if (isRateLimited(ip)) {
    return reply(429, "Too many requests. Please try again in a few minutes.");
  }

  const rows = [
    ["Name", escapeHtml(fields.name)],
    [
      "Email",
      `<a href="mailto:${encodeURIComponent(fields.email).replace("%40", "@")}">${escapeHtml(fields.email)}</a>`,
    ],
    ["Phone", escapeHtml(fields.phone)],
    ["State", escapeHtml(fields.state)],
    ["Service", escapeHtml(fields.service)],
  ]
    .map(
      ([label, value]) => `
              <tr>
                <td style="padding:10px;font-weight:bold;">${label}</td>
                <td style="padding:10px;">${value}</td>
              </tr>`
    )
    .join("");

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Website <info@axiowntech.com>", // Your verified email
      to: "info@axiowntech.com", // Your Zoho inbox
      replyTo: fields.email, // Customer email for Reply button
      subject: `New Contact Form - ${fields.name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8" />
        </head>
        <body style="font-family: Arial, sans-serif; background:#f5f5f5; padding:30px;">
          <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:10px;padding:30px;border:1px solid #e5e5e5;">
            <h2 style="color:#2563eb;margin-bottom:20px;">
              New Contact Form Submission
            </h2>
            <table style="width:100%;border-collapse:collapse;">${rows}
            </table>
            <hr style="margin:30px 0;" />
            <p style="font-size:13px;color:#777;">
              This email was automatically generated from the
              <strong>AxiownTech</strong> website contact form.
            </p>
          </div>
        </body>
        </html>
      `,
    });

    if (error) throw error;
    return reply(200, "Email sent successfully.");
  } catch (err) {
    // Details stay in the server log, never in the visitor's browser
    console.error("Contact form:", err);
    return reply(500, "We could not send your request. Please try again.");
  }
}

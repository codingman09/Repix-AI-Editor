import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATE_PATH = path.join(__dirname, "../templates/welcomeEmail.html");

function renderWelcomeTemplate({ username, email, accountType = "Free", registrationDate }) {
  const html = fs.readFileSync(TEMPLATE_PATH, "utf-8");
  const frontendUrl = process.env.FRONTEND_URL || process.env.CLIENT_URL || "http://localhost:5173";
  const dashboardUrl = `${frontendUrl.replace(/\/$/, "")}/dashboard`;
  const supportEmail = process.env.SUPPORT_EMAIL || "support@repix.studio";

  return html
    .replaceAll("{{username}}", username)
    .replaceAll("{{email}}", email)
    .replaceAll("{{accountType}}", accountType)
    .replaceAll("{{registrationDate}}", registrationDate)
    .replaceAll("{{dashboardUrl}}", dashboardUrl)
    .replaceAll("{{supportEmail}}", supportEmail);
}

export async function sendWelcomeEmail({ to, name, accountType = "Free" }) {
  const user = process.env.EMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.EMAIL_APP_PASSWORD || process.env.SMTP_PASS;
  const fromName = process.env.EMAIL_FROM_NAME || "REPIX";

  if (!user || !pass) {
    console.log(`[EmailService] EMAIL_USER/EMAIL_APP_PASSWORD not configured. Simulated welcome email to ${to} (${name}).`);
    return { simulated: true };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const registrationDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const html = renderWelcomeTemplate({
    username: name,
    email: to,
    accountType,
    registrationDate,
  });

  await transporter.sendMail({
    from: `"${fromName}" <${user}>`,
    to,
    subject: "Welcome to REPIX – Your Creative Journey Starts Here! 🎨",
    html,
  });

  return { sent: true };
}

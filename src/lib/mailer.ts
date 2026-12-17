import 'server-only';
import nodemailer, { type Transporter } from 'nodemailer';

// Outgoing mail goes through the Namecheap Private Email mailbox set in
// SMTP_USER / SMTP_PASS (Vercel environment variables). Without them, mail is
// skipped and the enquiry is still saved to the admin panel.
const host = process.env.SMTP_HOST?.trim() || 'mail.privateemail.com';
const port = Number(process.env.SMTP_PORT || 465);
const user = process.env.SMTP_USER?.trim() || '';
const pass = process.env.SMTP_PASS || '';

let transporter: Transporter | null = null;

export function mailConfigured() {
  return Boolean(user && pass);
}

export function mailSender() {
  return user;
}

export async function sendMail(message: { to: string; subject: string; text: string; replyTo?: string }) {
  if (!mailConfigured()) {
    console.warn('[mail] SMTP_USER or SMTP_PASS is not set; email skipped');
    return false;
  }
  transporter ??= nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
  await transporter.sendMail({ from: `"MachineGate" <${user}>`, ...message });
  return true;
}

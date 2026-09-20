import nodemailer, { Transporter } from "nodemailer";
import { env } from "../config/env";

let transporterPromise: Promise<Transporter> | null = null;

async function createTransporter(): Promise<Transporter> {
  if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT ?? 587,
      secure: env.SMTP_PORT === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
  }

  const testAccount = await nodemailer.createTestAccount();
  console.log(
    `[mailer] No SMTP_* env vars set — using a free Ethereal test inbox (${testAccount.user}).`
  );
  return nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: { user: testAccount.user, pass: testAccount.pass },
  });
}

function getTransporter(): Promise<Transporter> {
  if (!transporterPromise) {
    transporterPromise = createTransporter();
  }
  return transporterPromise;
}

async function sendMail(to: string, subject: string, html: string) {
  const transporter = await getTransporter();
  const info = await transporter.sendMail({ from: env.MAIL_FROM, to, subject, html });
  const previewUrl = nodemailer.getTestMessageUrl(info);
  if (previewUrl) {
    console.log(`[mailer] "${subject}" -> ${to} — preview: ${previewUrl}`);
  } else {
    console.log(`[mailer] "${subject}" -> ${to} sent (messageId ${info.messageId})`);
  }
}

export async function sendPasswordResetEmail(to: string, name: string, resetUrl: string) {
  await sendMail(
    to,
    "Reset your Booker password",
    `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2>Hi ${name},</h2>
        <p>We received a request to reset your Booker password. This link expires in 1 hour.</p>
        <p><a href="${resetUrl}" style="display:inline-block;padding:12px 20px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;">Reset password</a></p>
        <p>If you didn't request this, you can safely ignore this email.</p>
      </div>
    `
  );
}

export async function sendSaleNotificationEmail(
  to: string,
  name: string,
  book: { title: string; author: string; price: number; salePrice: number | null }
) {
  const price = book.salePrice ?? book.price;
  await sendMail(
    to,
    `${book.title} is now on sale!`,
    `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2>Good news, ${name}!</h2>
        <p>A book on your wishlist just went on sale:</p>
        <h3>${book.title}</h3>
        <p>by ${book.author}</p>
        <p style="font-size: 1.2em;"><strong>$${price.toFixed(2)}</strong></p>
        <p><a href="${env.FRONTEND_URL}/wishlist" style="display:inline-block;padding:12px 20px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;">View your wishlist</a></p>
        <p style="color:#888; font-size: 0.85em;">You're receiving this because "notify me about sales" is enabled in your Booker account settings.</p>
      </div>
    `
  );
}

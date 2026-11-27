import type { OtpPurpose } from "@/lib/auth/db";
import { OTP_MINUTES } from "@/lib/auth/otp";

const SUBJECTS: Record<OtpPurpose, string> = {
  register: "Your Open Certify verification code",
  reset: "Your Open Certify password reset code",
  "email-change": "Confirm your new email for Open Certify",
};

const INTRO: Record<OtpPurpose, string> = {
  register: "Use this code to finish creating your account.",
  reset: "Use this code to reset your password.",
  "email-change": "Use this code to confirm your new email address.",
};

// Sends the code through Gmail (SMTP). While you are developing and Gmail is not set up yet,
// the code is printed in the terminal instead, so you can still test everything.
export async function sendOtpEmail(to: string, code: string, purpose: OtpPurpose): Promise<void> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`\n[Open Certify] ${purpose} code for ${to}: ${code}\n`);
      return;
    }
    throw new Error("Email is not configured: set SMTP_USER and SMTP_PASS.");
  }

  const nodemailer = await import("nodemailer");
  const createTransport = nodemailer.createTransport ?? nodemailer.default.createTransport;
  const transporter = createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const text = `${INTRO[purpose]}\n\nYour code: ${code}\n\nIt expires in ${OTP_MINUTES} minutes. If you did not ask for it, you can ignore this email.`;
  const html = `<p>${INTRO[purpose]}</p><p style="font-size:28px;letter-spacing:6px;font-weight:700;margin:16px 0">${code}</p><p style="color:#555">It expires in ${OTP_MINUTES} minutes. If you did not ask for it, you can ignore this email.</p>`;

  await transporter.sendMail({
    from: process.env.SMTP_FROM ?? `Open Certify <${user}>`,
    to,
    subject: SUBJECTS[purpose],
    text,
    html,
  });
}

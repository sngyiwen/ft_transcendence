import nodemailer from "nodemailer";

import dotenv from "dotenv";

dotenv.config(); // load environment variables from .env

const EMAIL_SENDER = process.env.EMAIL_SENDER ?? "";
const EMAIL_PASS = process.env.EMAIL_PASS ?? "";


if (!EMAIL_SENDER || !EMAIL_PASS) {
  throw new Error("Missing EMAIL_SENDER or EMAIL_PASS in environment variables");
}

// Temporary in-memory storage for 2FA codes (email → { code, expiresAt })
const codes = new Map<string, { code: string; expiresAt: number }>();

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_SENDER,
    pass: EMAIL_PASS,
  },
});

// Send a 2FA code
export function sendTwoFACode(email: string): void {
  const code = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes from now
  codes.set(email, { code, expiresAt });

  const mailOptions: any = {
    from: EMAIL_SENDER,
    to: email,
    subject: 'NOT A SCAM OPEN THIS EMAIL FOR GOOD LUCK AKA YOUR 2FA CODE (42_transcendence)',
    text: `Your 2FA code is: ${code} (expires in 5 minutes)`
  };

  transporter.sendMail(mailOptions, (err: any, info: any) => { 
    if (err) console.log("Email error:", err);
    else console.log("2FA email sent:", info?.response);
  });
}

// Verify 2FA code
export function verifyTwoFACode(email: string, code: string): boolean {
  const entry = codes.get(email);
  if (!entry) return false;

  const now = Date.now();
  const valid = entry.code === code && now <= entry.expiresAt;

  if (valid) {
    codes.delete(email); // remove after successful verification
  } else if (now > entry.expiresAt) {
    codes.delete(email); // remove expired code
  }

  return valid;
  // In tests, accept a hardcoded code only
  // return code === "123456";
}

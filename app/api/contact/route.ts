import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactData } from "@/lib/data";

// Rate limiting lives in the Vercel WAF (one rule on /api/contact), not in code:
// in-memory counters don't hold across serverless instances.

const MAX = { name: 100, email: 200, subject: 200, message: 5000 } as const;
// No characters that could split one address into several (<>,;") or break a header line.
const EMAIL_RE = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

type Fields = Record<keyof typeof MAX, string>;

function parse(body: unknown): Fields | string {
  if (typeof body !== "object" || body === null) return "Invalid request body";
  const b = body as Record<string, unknown>;
  const out = {} as Fields;
  for (const key of Object.keys(MAX) as (keyof typeof MAX)[]) {
    const v = b[key];
    if (typeof v !== "string" || !v.trim()) return "All fields are required";
    if (v.length > MAX[key]) return `${key} is too long (max ${MAX[key]} characters)`;
    if (key !== "message" && /[\r\n]/.test(v)) return `${key} must be a single line`;
    out[key] = v.trim();
  }
  if (!EMAIL_RE.test(out.email)) return "Invalid email address";
  return out;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: the form hides this field, so only bots fill it. Pretend success so they move on.
  if (typeof body === "object" && body !== null && (body as Record<string, unknown>).website) {
    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  }

  const fields = parse(body);
  if (typeof fields === "string") {
    return NextResponse.json({ error: fields }, { status: 400 });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("Contact form: EMAIL_USER or EMAIL_PASS is not set");
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  const name = escapeHtml(fields.name);
  const email = escapeHtml(fields.email);
  const subject = escapeHtml(fields.subject);
  const message = escapeHtml(fields.message).replace(/\n/g, "<br>");

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: contactData.email,
      replyTo: fields.email,
      subject: `Portfolio Contact: ${fields.subject}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\nSubject: ${fields.subject}\n\n${fields.message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #14b8a6; border-bottom: 2px solid #14b8a6; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="padding: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <h3 style="color: #f97316;">Message:</h3>
            <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${message}</p>
          </div>
          <p style="color: #666; font-size: 12px; border-top: 1px solid #eee; padding-top: 10px;">
            This message was sent from your portfolio contact form.
          </p>
        </div>
      `,
    });
    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}

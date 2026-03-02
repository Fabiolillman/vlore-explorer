import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, tour, date, guests, message } = body;

    // Basic server-side validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // --- Email setup ---
    // Uses environment variables from .env.local
    // See HOW_TO_SET_UP_EMAIL.md for instructions
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_FROM,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });

    const emailBody = `
NEW TOUR ENQUIRY — Vlore Explorer
================================

From:     ${name}
Email:    ${email}
Phone:    ${phone || "Not provided"}
Tour:     ${tour || "Not specified"}
Date:     ${date || "Not specified"}
Guests:   ${guests || "Not specified"}

Message:
${message}

================================
This message was sent from the website contact form.
    `.trim();

    await transporter.sendMail({
      from: `"Vlore Explorer Website" <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_FROM,
      replyTo: email,
      subject: `New Enquiry from ${name} — Vlore Explorer`,
      text: emailBody,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1a1a2e;">
          <div style="background: #0a4f8e; padding: 20px 24px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">New Tour Enquiry</h1>
            <p style="color: rgba(255,255,255,0.75); margin: 6px 0 0; font-size: 14px;">Vlore Explorer — Website Contact Form</p>
          </div>
          <div style="background: #faf3e0; padding: 24px; border-radius: 0 0 12px 12px; border: 1px solid #e0d8c0;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr><td style="padding: 8px 0; font-weight: bold; width: 90px; color: #666;">Name</td><td style="padding: 8px 0;">${name}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #666;">Email</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #0a4f8e;">${email}</a></td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #666;">Phone</td><td style="padding: 8px 0;">${phone || "—"}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #666;">Tour</td><td style="padding: 8px 0;">${tour || "—"}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #666;">Date</td><td style="padding: 8px 0;">${date || "—"}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #666;">Guests</td><td style="padding: 8px 0;">${guests || "—"}</td></tr>
            </table>
            <div style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #e0e0e0;">
              <p style="margin: 0; font-weight: bold; color: #666; font-size: 13px; margin-bottom: 8px;">MESSAGE</p>
              <p style="margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="margin-top: 16px; font-size: 12px; color: #999;">Reply directly to this email to respond to ${name}.</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}

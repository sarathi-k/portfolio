import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // SSL
      auth: {
        user: process.env.SMTP_USER,   // your Gmail address
        pass: process.env.SMTP_PASS,   // Gmail App Password (16 chars)
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: "sarathikumar.k21@gmail.com",
      replyTo: email,
      subject: `📩 New Message from ${name} — Portfolio`,
      html: `
        <div style="font-family:sans-serif;max-width:520px;margin:0 auto;background:#0a0e1a;color:#f1f5f9;border-radius:12px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#7c3aed,#00f0ff);padding:24px 28px;">
            <h2 style="margin:0;color:#fff;font-size:20px;">New Portfolio Message 🚀</h2>
          </div>
          <div style="padding:28px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:10px 0;color:#a855f7;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;width:80px;">Name</td>
                <td style="padding:10px 0;color:#f1f5f9;font-size:15px;">${name}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;color:#a855f7;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Email</td>
                <td style="padding:10px 0;"><a href="mailto:${email}" style="color:#00f0ff;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding:10px 0;color:#a855f7;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;vertical-align:top;">Message</td>
                <td style="padding:10px 0;color:#f1f5f9;font-size:15px;line-height:1.6;">${message.replace(/\n/g, "<br/>")}</td>
              </tr>
            </table>
          </div>
          <div style="padding:16px 28px;background:rgba(124,58,237,0.1);border-top:1px solid rgba(124,58,237,0.2);font-size:11px;color:#6b7280;">
            Sent from sarathikumar.k21@gmail.com portfolio — ${new Date().toLocaleString()}
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("SMTP error:", err);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }
}

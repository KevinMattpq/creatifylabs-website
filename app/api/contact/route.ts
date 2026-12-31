import { Resend } from "resend";
import { NextResponse } from "next/server";

// The sender's domain (creatifylabs.studio) must be verified in Resend, or sends will fail.
const FROM = "Creatify Labs <noreply@creatifylabs.studio>";
const TO = "info@creatifylabs.studio";

const MAX = { name: 100, email: 200, phone: 40, service: 100, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Escape user input before putting it into the email's HTML
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot: real visitors never see or fill the "website" field; bots do.
    // Pretend success so bots don't retry.
    if (clean(body.website, 200)) {
      return NextResponse.json({ success: true });
    }

    const firstName = clean(body.firstName, MAX.name);
    const lastName = clean(body.lastName, MAX.name);
    const email = clean(body.email, MAX.email);
    const phone = clean(body.phone, MAX.phone);
    const service = clean(body.service, MAX.service);
    const message = clean(body.message, MAX.message);

    if (!firstName || !lastName || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const safe = {
      name: escapeHtml(`${firstName} ${lastName}`),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      service: escapeHtml(service),
      message: message ? escapeHtml(message).replace(/\n/g, "<br>") : "(no message provided)",
    };

    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject: `CreatifyLabs new lead ${firstName} ${lastName}${service ? ` - ${service}` : ""}`.replace(/[\r\n]/g, " "),
      html: `
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Email:</strong> ${safe.email}</p>
        ${phone ? `<p><strong>Phone:</strong> ${safe.phone}</p>` : ""}
        ${service ? `<p><strong>Service:</strong> ${safe.service}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${safe.message}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

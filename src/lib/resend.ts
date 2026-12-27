import { Resend } from "resend";
import type { ContactInput } from "@/lib/validations/contact.schema";

export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigError";
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendContactEmail(data: ContactInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_EMAIL?.trim();

  if (!apiKey || !to) {
    throw new EmailConfigError(
      "RESEND_API_KEY and CONTACT_EMAIL must be configured.",
    );
  }

  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";
  const resend = new Resend(apiKey);

  const safeSubject = data.subject.replace(/[\r\n]+/g, " ");
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    "",
    data.message,
  ];

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: data.email,
    subject: `[Portfolio] ${safeSubject}`,
    text: lines.join("\n"),
    html: `
      <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #0f1b2d;">
        <h2 style="margin: 0 0 16px; font-size: 18px;">New message from your portfolio</h2>
        <p style="margin: 0 0 4px;"><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p style="margin: 0 0 4px;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <div style="padding: 16px; border-left: 3px solid #2563eb; background: #f6f7f9; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
      </div>
    `,
  });

  if (error) {
    throw new Error(`Resend rejected the message: ${error.message}`);
  }
}

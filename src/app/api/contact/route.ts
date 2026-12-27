import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/resend";
import {
  contactSchema,
  formatFieldErrors,
} from "@/lib/validations/contact.schema";
import type { ContactApiResponse } from "@/types/contact";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;

function respond(
  body: ContactApiResponse,
  status: number,
  headers?: Record<string, string>,
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`);

  if (!limit.allowed) {
    return respond(
      {
        success: false,
        message: "Too many requests. Please try again later.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return respond(
      { success: false, message: "Unable to send message." },
      415,
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return respond(
      { success: false, message: "Unable to send message." },
      413,
    );
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > MAX_BODY_BYTES) {
      return respond(
        { success: false, message: "Unable to send message." },
        413,
      );
    }
    raw = JSON.parse(text);
  } catch {
    return respond(
      { success: false, message: "Unable to send message." },
      400,
    );
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return respond(
      {
        success: false,
        message: "Unable to send message.",
        fieldErrors: formatFieldErrors(parsed.error),
      },
      400,
    );
  }

  // Honeypot field: humans never see or fill this input. Return a generic
  // success so bots do not learn that the trap worked.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return respond(
      { success: true, message: "Message sent successfully." },
      200,
    );
  }

  const linkCount = (parsed.data.message.match(/https?:\/\//gi) ?? []).length;
  if (linkCount > 2) {
    return respond(
      {
        success: false,
        message: "Unable to send message.",
        fieldErrors: {
          message: "Remove some links from your message or keep it to two at most.",
        },
      },
      400,
    );
  }

  try {
    await sendContactEmail(parsed.data);
    return respond(
      { success: true, message: "Message sent successfully." },
      200,
    );
  } catch (error) {
    console.error("[api/contact] Failed to send message:", error);
    return respond(
      { success: false, message: "Unable to send message." },
      500,
    );
  }
}

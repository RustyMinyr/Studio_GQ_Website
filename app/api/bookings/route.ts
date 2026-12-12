import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin } from "@/lib/request-origin";
import { clientKey } from "@/lib/request-rate-limit";

import { bookingSchema } from "@/lib/booking-schema";
import { notifyClientOfPendingBooking, notifyStudioOfBooking } from "@/lib/booking-email";
import {
  createBooking,
  TursoBookingError,
} from "@/lib/turso-bookings";
import { getTursoConfig } from "@/lib/turso";

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_SECONDS = 60;

type RateEntry = { count: number; resetAt: number };
const requestCounts = new Map<string, RateEntry>();

function rateLimit(request: NextRequest) {
  const now = Date.now();
  const key = clientKey(request);
  const previous = requestCounts.get(key);
  const current =
    !previous || previous.resetAt <= now
      ? { count: 1, resetAt: now + RATE_WINDOW_SECONDS * 1000 }
      : { count: previous.count + 1, resetAt: previous.resetAt };

  requestCounts.set(key, current);

  if (requestCounts.size > 500) {
    for (const [entryKey, entry] of requestCounts) {
      if (entry.resetAt <= now) requestCounts.delete(entryKey);
    }
  }

  return {
    allowed: current.count <= RATE_LIMIT,
    remaining: Math.max(0, RATE_LIMIT - current.count),
    resetSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
  };
}

function responseHeaders(remaining: number, resetSeconds: number) {
  return {
    "Cache-Control": "no-store",
    "RateLimit-Limit": String(RATE_LIMIT),
    "RateLimit-Policy": `${RATE_LIMIT};w=${RATE_WINDOW_SECONDS}`,
    "RateLimit-Remaining": String(remaining),
    "RateLimit-Reset": String(resetSeconds),
    "X-Content-Type-Options": "nosniff",
  };
}

export async function POST(request: NextRequest) {
  const limit = rateLimit(request);
  const headers = responseHeaders(limit.remaining, limit.resetSeconds);

  if (!limit.allowed) {
    return NextResponse.json(
      { message: "Too many booking attempts. Please wait a minute and try again." },
      {
        status: 429,
        headers: { ...headers, "Retry-After": String(limit.resetSeconds) },
      },
    );
  }

  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { message: "This request could not be accepted." },
      { status: 403, headers },
    );
  }

  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return NextResponse.json(
      { message: "Send the booking as JSON." },
      { status: 415, headers },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { message: "The booking is too large." },
      { status: 413, headers },
    );
  }

  let payload: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { message: "The booking is too large." },
        { status: 413, headers },
      );
    }
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json(
      { message: "The booking could not be read." },
      { status: 400, headers },
    );
  }

  const honeypot =
    payload && typeof payload === "object"
      ? (payload as Record<string, unknown>).website
      : undefined;
  if (typeof honeypot === "string" && honeypot.trim()) {
    return NextResponse.json(
      { message: "Thanks. Your booking request has been received." },
      { status: 202, headers },
    );
  }

  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Check the highlighted fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400, headers },
    );
  }

  const config = getTursoConfig();
  if (!config) {
    return NextResponse.json(
      {
        message:
          "Online booking is not configured yet. Please contact Studio GQ directly.",
        configured: false,
      },
      { status: 503, headers },
    );
  }

  try {
    const bookingId = await createBooking(config, parsed.data);
    const [notification, pendingEmail] = await Promise.all([
      notifyStudioOfBooking(parsed.data, bookingId),
      notifyClientOfPendingBooking(parsed.data, bookingId),
    ]);
    const mailIssue = [notification, pendingEmail].some(
      (result) => !result.sent && result.reason !== "disabled",
    );
    if (mailIssue) {
      console.error("Studio booking saved with incomplete notifications", {
        bookingId, studio: notification.reason, customer: pendingEmail.reason,
      });
    }
    return NextResponse.json(
      {
        message: mailIssue
          ? `Your request was saved, but we couldn't send all notifications. Please contact bookings@studiogq.co.za with reference ${bookingId}. You don't need to submit again.`
          : "Your booking request has been submitted. A member of the Studio GQ team will be in touch shortly.",
        bookingGroupId: bookingId,
        notification: notification.reason,
        pendingEmail: pendingEmail.reason,
        configured: true,
      },
      { status: 201, headers },
    );
  } catch (error) {
    if (error instanceof TursoBookingError && error.kind === "idempotency") {
      return NextResponse.json(
        { message: error.message, code: "request_mismatch", configured: true },
        { status: 409, headers },
      );
    }

    if (error instanceof TursoBookingError && error.kind === "conflict") {
      return NextResponse.json(
        { message: error.message, code: "slot_unavailable", configured: true },
        { status: 409, headers },
      );
    }

    return NextResponse.json(
      {
        message:
          error instanceof TursoBookingError
            ? error.message
            : "The booking could not be saved. Please try again.",
        configured: true,
      },
      { status: 502, headers },
    );
  }
}

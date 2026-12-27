import assert from "node:assert/strict";
import test from "node:test";
import {
  contactSchema,
  formatFieldErrors,
} from "../src/lib/validations/contact.schema.ts";
import {
  RATE_LIMIT,
  checkRateLimit,
  resetRateLimit,
} from "../src/lib/rate-limit.ts";

const validPayload = {
  name: "  John Doe  ",
  email: "  john@example.com ",
  subject: "Job Opportunity",
  message: "I would like to discuss a junior .NET developer opportunity.",
  website: "",
};

test("contact schema accepts a valid message and trims fields", () => {
  const result = contactSchema.safeParse(validPayload);
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.name, "John Doe");
    assert.equal(result.data.email, "john@example.com");
  }
});

test("contact schema reports one error per invalid field", () => {
  const result = contactSchema.safeParse({
    name: "A",
    email: "not-an-email",
    subject: "Hi",
    message: "Too short",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    const errors = formatFieldErrors(result.error);
    assert.deepEqual(Object.keys(errors).sort(), [
      "email",
      "message",
      "name",
      "subject",
    ]);
    assert.match(errors.email ?? "", /valid email/i);
  }
});

test("contact schema rejects empty whitespace-only fields", () => {
  const result = contactSchema.safeParse({
    name: "   ",
    email: "   ",
    subject: "   ",
    message: " ".repeat(30),
  });
  assert.equal(result.success, false);
});

test("rate limiter blocks the request after the configured maximum", () => {
  resetRateLimit();
  const key = "contact:test-ip";
  const now = 1_800_000_000_000;

  for (let i = 0; i < RATE_LIMIT.maxRequests; i += 1) {
    const result = checkRateLimit(key, now + i);
    assert.equal(result.allowed, true, `request ${i + 1} should pass`);
  }

  const blocked = checkRateLimit(key, now + 100);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterSeconds > 0);

  const afterReset = checkRateLimit(key, now + RATE_LIMIT.windowMs + 1);
  assert.equal(afterReset.allowed, true);
});

test("rate limiter keeps separate buckets per key", () => {
  resetRateLimit();
  const now = 1_800_000_000_000;
  for (let i = 0; i < RATE_LIMIT.maxRequests; i += 1) {
    checkRateLimit("contact:a", now);
  }
  assert.equal(checkRateLimit("contact:a", now).allowed, false);
  assert.equal(checkRateLimit("contact:b", now).allowed, true);
  resetRateLimit();
});

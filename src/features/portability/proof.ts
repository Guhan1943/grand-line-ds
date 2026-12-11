import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

function secret() {
  return process.env.PORTABLE_DATA_SECRET || process.env.AUTH_SECRET
    || process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET_1 || process.env.AUTH_SECRET_2 || process.env.AUTH_SECRET_3;
}

function ordered(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(ordered);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([key, item]) => [key, ordered(item)]));
}

export function digest(userId: string, purpose: "evidence" | "preview", data: unknown) {
  const key = secret();
  return key ? createHmac("sha256", key).update(JSON.stringify([purpose, userId, ordered(data)])).digest("hex") : null;
}

export function matches(expected: string | null, actual: string | null) {
  if (!expected || !actual || !/^[a-f0-9]{64}$/.test(actual)) return false;
  return timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(actual, "hex"));
}

export function createPreviewToken(userId: string, text: string, now = Date.now()) {
  const expires = now + 15 * 60_000;
  const signature = digest(userId, "preview", { text, expires });
  return signature ? expires + "." + signature : null;
}

export function validPreviewToken(userId: string, text: string, token: string, now = Date.now()) {
  const [timestamp, signature, extra] = token.split(".");
  const expires = Number(timestamp);
  if (extra || !Number.isSafeInteger(expires) || expires < now || expires > now + 15 * 60_000) return false;
  return matches(digest(userId, "preview", { text, expires }), signature ?? null);
}

import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

export const cabinetSessionCookie = "nordictech_gabinetes";
export const cabinetSessionLifetime = 2 * 60 * 60;

const signaturePattern = /^[A-Za-z0-9_-]{43}$/;

function sign(purpose: "qr" | "session", value: string) {
  const secret = process.env.GABINETES_QR_SECRET;
  if (!secret || !signaturePattern.test(secret)) return null;

  return createHmac("sha256", Buffer.from(secret, "base64url"))
    .update(`gabinetes:${purpose}:v1:${value}`)
    .digest("base64url");
}

function matchesSignature(provided: string, expected: string | null) {
  return expected !== null && signaturePattern.test(provided)
    && timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
}

export function cabinetAccessPath(id: string, invalid = false) {
  const params = new URLSearchParams({ panel: id });
  if (invalid) params.set("error", "1");
  return `/gabinetes/acceso?${params}`;
}

export function isCabinetAccessCode(id: string, code: string) {
  return matchesSignature(code, sign("qr", id));
}

export function createCabinetSession() {
  const expires = Math.floor(Date.now() / 1000) + cabinetSessionLifetime;
  const signature = sign("session", String(expires));
  return signature ? `${expires}.${signature}` : null;
}

export function hasCabinetSession(cookie: string | undefined) {
  if (!cookie) return false;

  const session = /^(\d{1,12})\.([A-Za-z0-9_-]{43})$/.exec(cookie);
  if (!session) return false;

  const [, expires, signature] = session;
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return false;

  return matchesSignature(signature, sign("session", expires));
}

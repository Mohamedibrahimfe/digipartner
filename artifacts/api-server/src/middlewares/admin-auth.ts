import type { NextFunction, Request, Response } from "express";
import crypto from "node:crypto";

const COOKIE_NAME = "admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSecret(): string {
  return process.env["ADMIN_SESSION_SECRET"] ?? "dev-only-insecure-secret";
}

function sign(data: string): string {
  return crypto.createHmac("sha256", getSecret()).update(data).digest("base64url");
}

function createToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + SESSION_TTL_MS }),
    "utf8",
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token: string): string | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expected = sign(payload);
  const actual = sig.slice(0, expected.length);
  if (!crypto.timingSafeEqual(Buffer.from(actual), Buffer.from(expected))) {
    return null;
  }

  try {
    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { u: string; exp: number };
    if (typeof data.u !== "string" || typeof data.exp !== "number") return null;
    if (data.exp < Date.now()) return null;
    return data.u;
  } catch {
    return null;
  }
}

export function createAdminSession(res: Response, username: string): void {
  res.cookie(COOKIE_NAME, createToken(username), {
    httpOnly: true,
    sameSite: "lax",
    // Secure only when served over https in production; allow http in dev.
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_TTL_MS,
    path: "/",
  });
}

export function clearAdminSession(res: Response): void {
  res.clearCookie(COOKIE_NAME, { path: "/" });
}

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const token = req.cookies?.[COOKIE_NAME];
  const username = typeof token === "string" ? verifyToken(token) : null;

  if (!username) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  res.locals["adminUser"] = username;
  next();
}

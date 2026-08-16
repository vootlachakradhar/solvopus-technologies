import "server-only";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import crypto from "crypto";
import { prisma } from "./prisma";
import { authConfig } from "./config";
import type { AdminUser } from "@prisma/client";

const SESSION_COOKIE = authConfig.cookieName;
const MAX_AGE = authConfig.maxAgeHours * 60 * 60; // seconds

type SessionPayload = {
  userId: string;
  email: string;
  name: string;
  role: string;
  issuedAt: number;
  expiresAt: number;
};

function sign(payload: SessionPayload): string {
  const data = JSON.stringify(payload);
  const mac = signData(data);
  return `${Buffer.from(data).toString("base64url")}.${mac}`;
}

function signData(data: string): string {
  return crypto.createHmac("sha256", authConfig.secret).update(data).digest("base64url");
}

function verify(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [dataB64, mac] = parts;
  try {
    const data = Buffer.from(dataB64, "base64url").toString("utf8");
    const expected = signData(data);
    // Constant-time comparison
    if (mac.length !== expected.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return null;
    const payload = JSON.parse(data) as SessionPayload;
    if (Date.now() > payload.expiresAt) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function createSession(user: AdminUser): Promise<void> {
  const now = Date.now();
  const payload: SessionPayload = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    issuedAt: now,
    expiresAt: now + MAX_AGE * 1000,
  };
  const token = sign(payload);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
  await prisma.adminUser.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verify(token);
}

export async function getCurrentUser(): Promise<AdminUser | null> {
  const session = await getSession();
  if (!session) return null;
  const user = await prisma.adminUser.findUnique({
    where: { id: session.userId },
  });
  if (!user || !user.isActive) return null;
  return user;
}

export async function requireUser(): Promise<AdminUser> {
  const user = await getCurrentUser();
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}

export async function requireSuperAdmin(): Promise<AdminUser> {
  const user = await requireUser();
  if (user.role !== "super_admin") throw new Error("FORBIDDEN");
  return user;
}

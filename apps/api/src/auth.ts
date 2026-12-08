import crypto from "node:crypto";
import type { FastifyReply, FastifyRequest } from "fastify";
import { and, eq, gt } from "drizzle-orm";
import { db, sessions, users } from "@samkn/database";
import type { UserRole } from "@samkn/contracts";

export const SESSION_COOKIE_NAME = "samkn_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export interface AuthenticatedUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
}

declare module "fastify" {
  interface FastifyRequest {
    authUser?: AuthenticatedUser;
    sessionTokenHash?: string;
  }
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(keyHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function hashSessionToken(token: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(token).digest("hex");
}

export async function createSession(params: {
  userId: string;
  secret: string;
  ipAddress?: string;
  userAgent?: string;
}) {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(rawToken, params.secret);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(sessions).values({
    userId: params.userId,
    tokenHash,
    expiresAt,
    ipAddress: params.ipAddress?.slice(0, 64),
    userAgent: params.userAgent?.slice(0, 256),
  });

  return { rawToken, expiresAt };
}

export function buildRequireAuth(secret: string, allowedRoles?: UserRole[]) {
  return async function requireAuth(request: FastifyRequest, reply: FastifyReply) {
    const rawToken = request.cookies?.[SESSION_COOKIE_NAME];
    if (!rawToken) {
      return reply.code(401).send({ error: "Authentication required." });
    }

    const tokenHash = hashSessionToken(rawToken, secret);
    const now = new Date();

    const rows = await db
      .select({
        userId: users.id,
        email: users.email,
        displayName: users.displayName,
        role: users.role,
        isActive: users.isActive,
      })
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(and(eq(sessions.tokenHash, tokenHash), gt(sessions.expiresAt, now)))
      .limit(1);

    const match = rows[0];
    if (!match || !match.isActive) {
      return reply.code(401).send({ error: "Session expired or invalid." });
    }

    if (allowedRoles && !allowedRoles.includes(match.role)) {
      return reply.code(403).send({ error: "Insufficient permissions." });
    }

    request.authUser = {
      id: match.userId,
      email: match.email,
      displayName: match.displayName,
      role: match.role,
    };
    request.sessionTokenHash = tokenHash;
  };
}

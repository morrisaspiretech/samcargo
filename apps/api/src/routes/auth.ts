import type { FastifyInstance } from "fastify";
import { eq } from "drizzle-orm";
import { LoginSchema } from "@samkn/contracts";
import { db, sessions, users } from "@samkn/database";
import {
  buildRequireAuth,
  createSession,
  SESSION_COOKIE_NAME,
  verifyPassword,
} from "../auth.js";
import { recordAuditLog } from "../audit.js";

export async function registerAuthRoutes(
  app: FastifyInstance,
  params: { sessionSecret: string; isProduction: boolean }
) {
  const requireAuth = buildRequireAuth(params.sessionSecret);

  app.post(
    "/api/v1/auth/login",
    {
      config: {
        rateLimit: {
          max: 8,
          timeWindow: "1 minute",
        },
      },
    },
    async (request, reply) => {
      const parsed = LoginSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({
          error: "Invalid email or password format.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
      }

      const { email, password } = parsed.data;
      const user = await db.query.users.findFirst({
        where: eq(users.email, email.toLowerCase()),
      });

      if (!user || !user.isActive || !verifyPassword(password, user.passwordHash)) {
        await recordAuditLog({
          action: "AUTH_LOGIN_FAILED",
          entityType: "user",
          entityId: email.toLowerCase(),
          requestId: request.id,
        });
        return reply.code(401).send({ error: "Invalid credentials." });
      }

      const session = await createSession({
        userId: user.id,
        secret: params.sessionSecret,
        ipAddress: request.ip,
        userAgent: request.headers["user-agent"],
      });

      await db
        .update(users)
        .set({ lastLoginAt: new Date(), updatedAt: new Date() })
        .where(eq(users.id, user.id));

      await recordAuditLog({
        actorUserId: user.id,
        action: "AUTH_LOGIN_SUCCESS",
        entityType: "user",
        entityId: user.id,
        requestId: request.id,
      });

      reply.setCookie(SESSION_COOKIE_NAME, session.rawToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: params.isProduction,
        path: "/",
        expires: session.expiresAt,
      });

      return {
        user: {
          id: user.id,
          email: user.email,
          displayName: user.displayName,
          role: user.role,
        },
      };
    }
  );

  app.post("/api/v1/auth/logout", { preHandler: [requireAuth] }, async (request, reply) => {
    if (request.sessionTokenHash) {
      await db.delete(sessions).where(eq(sessions.tokenHash, request.sessionTokenHash));
    }

    await recordAuditLog({
      actorUserId: request.authUser?.id,
      action: "AUTH_LOGOUT",
      entityType: "user",
      entityId: request.authUser?.id ?? "unknown",
      requestId: request.id,
    });

    reply.clearCookie(SESSION_COOKIE_NAME, { path: "/" });
    return { ok: true };
  });

  app.get("/api/v1/auth/me", { preHandler: [requireAuth] }, async (request) => {
    return { user: request.authUser };
  });
}

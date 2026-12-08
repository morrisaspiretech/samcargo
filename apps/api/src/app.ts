import Fastify, { type FastifyInstance } from "fastify";
import cookie from "@fastify/cookie";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import { createMailer } from "@samkn/email";
import { loadConfig, type ApiConfig } from "./config.js";
import { registerPublicRoutes } from "./routes/public.js";
import { registerAuthRoutes } from "./routes/auth.js";
import { registerAdminRoutes } from "./routes/admin.js";

export async function buildApp(customConfig?: Partial<ApiConfig>): Promise<FastifyInstance> {
  const baseConfig = loadConfig();
  const config: ApiConfig = {
    ...baseConfig,
    ...customConfig,
    email: {
      ...baseConfig.email,
      ...customConfig?.email,
    },
  };

  const app = Fastify({
    logger:
      config.nodeEnv === "test"
        ? false
        : {
            level: config.nodeEnv === "production" ? "info" : "debug",
            redact: ["req.headers.cookie", "req.headers.authorization"],
          },
  });

  await app.register(helmet, {
    contentSecurityPolicy: false,
  });

  await app.register(cors, {
    origin: config.corsOrigin,
    credentials: true,
  });

  await app.register(cookie);

  await app.register(rateLimit, {
    max: 120,
    timeWindow: "1 minute",
  });

  const mailer = createMailer(config.email);

  await registerPublicRoutes(app, mailer);
  await registerAuthRoutes(app, {
    sessionSecret: config.sessionSecret,
    isProduction: config.nodeEnv === "production",
  });
  await registerAdminRoutes(app, {
    sessionSecret: config.sessionSecret,
  });

  return app;
}

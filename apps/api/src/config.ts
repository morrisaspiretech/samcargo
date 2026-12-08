export interface ApiConfig {
  port: number;
  host: string;
  nodeEnv: string;
  corsOrigin: string[];
  sessionSecret: string;
  email: {
    host: string;
    port: number;
    user?: string;
    pass?: string;
    from: string;
    leadNotificationTo: string;
  };
}

export function loadConfig(): ApiConfig {
  const corsRaw = process.env.CORS_ORIGIN ?? "http://localhost:3000";
  return {
    port: Number(process.env.API_PORT ?? 4000),
    host: process.env.API_HOST ?? "0.0.0.0",
    nodeEnv: process.env.NODE_ENV ?? "development",
    corsOrigin: corsRaw.split(",").map((s) => s.trim()).filter(Boolean),
    sessionSecret:
      process.env.SESSION_SECRET ?? "samkn_dev_session_secret_replace_in_production_32chars",
    email: {
      host: process.env.SMTP_HOST ?? "localhost",
      port: Number(process.env.SMTP_PORT ?? 1025),
      user: process.env.SMTP_USER || undefined,
      pass: process.env.SMTP_PASS || undefined,
      from: process.env.EMAIL_FROM ?? "noreply@samkncargo.example",
      leadNotificationTo: process.env.LEAD_NOTIFICATION_TO ?? "operations@samkncargo.example",
    },
  };
}

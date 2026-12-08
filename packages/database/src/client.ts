import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema.js";

const connectionString =
  process.env.DATABASE_URL ?? "postgresql://samkn:samkn_dev_password@localhost:5432/samkn_cargo";

export const pool = new Pool({
  connectionString,
  max: 10,
  connectionTimeoutMillis: 800,
});

export const db = drizzle(pool, { schema });
export type Database = typeof db;

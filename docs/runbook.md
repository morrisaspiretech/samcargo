# SAM KN CARGO — Operational Runbook

## 1. Local Development & Infrastructure
1. Copy `.env.example` to `.env` and configure `DATABASE_URL`, `SESSION_SECRET`, and SMTP credentials.
2. Start PostgreSQL and Mailpit locally:
   ```bash
   docker compose -f infra/docker/docker-compose.yml up -d
   ```
3. Push schema / run migrations and seed default admin & `site_settings`:
   ```bash
   pnpm db:push
   pnpm db:seed
   ```
4. Start both `apps/web` (`:3000`) and `apps/api` (`:4000`):
   ```bash
   pnpm dev
   ```

## 2. Lead Notification Resilience & Retries
- `POST /api/v1/quotes` commits the `enquiries`, `enquiry_events`, and `consent_records` rows in a PostgreSQL transaction **before** calling SMTP/Resend.
- If email delivery fails, the enquiry remains safely stored in PostgreSQL with `notification_status = 'FAILED'` and `notification_error` recorded.
- Check `/admin` -> **System Health -> Failed Email Alerts** daily and inspect `apps/api` structured logs for `Quote email notification failed`.

## 3. Disabling a Compromised Staff Account
1. Sign in as an `ADMIN` user or connect directly to PostgreSQL.
2. Set `users.is_active = false` for the affected user and delete active rows from `sessions` for that `user_id`.
3. Rotate `SESSION_SECRET` if secret exposure is suspected.

## 4. Database Backups & Restore Verification
- Take daily automated PostgreSQL snapshots (`pg_dump` / managed provider backups) with off-site retention.
- Test restoration into an isolated staging database before relying on any backup schedule.

## 5. Deployment Rollback
- Deploy `apps/web` and `apps/api` from tagged releases; run backward-compatible Drizzle migrations prior to code switchover.
- To roll back, redeploy the previous release tag; do not run destructive down-migrations in production without a verified snapshot.

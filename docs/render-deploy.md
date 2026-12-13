# Deploying SAM KN CARGO on Render

This repository supports **both** deployment modes without changing application code:

1. **Temporary Static Site (`@samkn/web` via `output: "export"`)** — fast, free-tier compatible, serves all public pages, guides, FAQs, and UI immediately.
2. **Full Web Service (`@samkn/web` + `@samkn/api` + PostgreSQL)** — enables server-side quote/contact submissions, live tracking lookup, email notifications, and `/admin` CRM.

---

## Mode 1: Temporary Render Static Site (Current Default)

A [`render.yaml`](../render.yaml) blueprint is included at the repository root.

### Option A: Blueprint Deploy (Recommended)
1. In the Render Dashboard, click **New + -> Blueprint**.
2. Connect `morrisaspiretech/samcargo` (branch `main`).
3. Render reads `render.yaml` and configures `sam-kn-cargo-web` automatically.

### Option B: Manual Static Site Setup
- **Service Type:** Static Site
- **Branch:** `main`
- **Root Directory:** *(leave blank — monorepo root)*
- **Build Command:**
  ```bash
  corepack enable && pnpm install --frozen-lockfile && pnpm --filter @samkn/web build:static
  ```
- **Publish Directory:**
  ```text
  apps/web/out
  ```
- **Environment Variables:**
  - `NODE_VERSION` = `22`
  - `STATIC_EXPORT` = `true`
  - `NEXT_PUBLIC_SITE_URL` = your Render static URL (e.g. `https://sam-kn-cargo-web.onrender.com`)
  - Optional: `NEXT_PUBLIC_API_URL` if you later host `@samkn/api` separately and want static forms to post to it.

> **Note on Static Forms:** While hosted statically without `NEXT_PUBLIC_API_URL` / `@samkn/api`, interactive forms remain accessible and clearly instruct visitors to call `0797577032` or message via WhatsApp.

---

## Mode 2: Upgrading Later to Render Web Service

When ready to run the live Next.js server, API, and PostgreSQL database:

1. **Create Render PostgreSQL** (`sam-kn-cargo-db`) and copy its `DATABASE_URL`.
2. **Create Web Service for API (`@samkn/api`):**
   - **Build Command:**
     ```bash
     corepack enable && pnpm install --frozen-lockfile && pnpm --filter @samkn/contracts build && pnpm --filter @samkn/shared build && pnpm --filter @samkn/database build && pnpm --filter @samkn/api build
     ```
   - **Start Command:**
     ```bash
     pnpm --filter @samkn/database db:push && pnpm --filter @samkn/api start
     ```
   - **Env Vars:** `DATABASE_URL`, `SESSION_SECRET`, `CORS_ORIGIN=https://<your-web-domain>`, plus SMTP vars if enabled.
3. **Create Web Service for Frontend (`@samkn/web`):**
   - **Build Command:**
     ```bash
     corepack enable && pnpm install --frozen-lockfile && pnpm --filter @samkn/web build
     ```
   - **Start Command:**
     ```bash
     pnpm --filter @samkn/web start
     ```
   - **Env Vars (make sure `STATIC_EXPORT` is NOT set):**
     - `NODE_VERSION` = `22`
     - `API_INTERNAL_URL` = `https://<your-api-service>.onrender.com`
     - `NEXT_PUBLIC_SITE_URL` = `https://<your-web-domain>`
   - Re-enable Next.js `rewrites()` and `redirects()` automatically because `STATIC_EXPORT` is unset.

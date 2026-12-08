# SAM KN CARGO — Digital Platform Monorepo

Reconciled monorepo built with **Next.js 15 (App Router)**, **Node.js + Fastify**, **Drizzle ORM + PostgreSQL**, and **Zod**, following the SAM KN CARGO Website & Digital Business Blueprint.

## Workspace Layout

- `apps/web` — Next.js 15 public website and private `/admin` CRM workspace
- `apps/api` — Fastify modular monolith API service
- `packages/contracts` — Shared Zod validation schemas, enums, and owner verification checklist
- `packages/database` — Drizzle ORM schema, migrations, and seed script
- `packages/email` — Transactional email templates (Nodemailer / Mailpit / Resend)
- `packages/seo` — Canonical URL and JSON-LD schema helpers
- `packages/shared` — Kenyan phone normalization, reference generator, EAT timezone formatting
- `packages/ui` — Brand design tokens (`tokens.css`), vector logo lockup, and UI primitives
- `infra/docker` — Local PostgreSQL 16 and Mailpit containers
- `docs` — Owner verification checklist and operational runbook

## Quick Start

```bash
pnpm install
cp .env.example .env
docker compose -f infra/docker/docker-compose.yml up -d
pnpm db:push
pnpm db:seed
pnpm dev
```

## Verification Commands

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

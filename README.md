# TanStack Start Solid Monorepo

Monorepo with Turbo + Bun containing:

- `apps/portal`: TanStack Start + Solid app (port 3000)
- `apps/admin`: TanStack Start + Solid app (port 3001)
- `packages/ui`: shared Solid UI components
- `packages/db`: shared Drizzle PostgreSQL schema/client

## Setup

1. Copy env file:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
bun install
```

3. Run both apps:

```bash
bun run dev
```

## Drizzle Commands

```bash
bun run db:generate
bun run db:migrate
bun run db:push
```

No API routes are created yet. Both apps include `/users` UI routes with placeholder data.

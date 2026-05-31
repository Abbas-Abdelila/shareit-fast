# ShareIt.fast

ShareIt.fast is a Cloudflare-native TanStack Start app for turning uploaded HTML artifacts into temporary shareable links.

## Development

```bash
pnpm install
pnpm dev
```

Use `pnpm dev` or `pnpm run dev`. Do not use `pnpx run dev`.

## Worker Setup

The Worker is configured in `wrangler.jsonc`.

```jsonc
{
  "main": "@tanstack/react-start/server-entry"
}
```

That is the official default TanStack Start Worker entrypoint. We do not need a custom `src/server.ts` until we add Worker-only handlers like Cron, Queues, Durable Objects, or Workflows.

The current Worker bindings are:

- `DB`: Cloudflare D1 database `shareit-fast-dev`
- `ARTIFACTS`: EU R2 bucket `shareit-fast-artifacts-dev`
- `APP_ENV`: `dev`

Validate the Worker package without deploying:

```bash
pnpm wrangler deploy --dry-run
```

Deploy when ready:

```bash
pnpm deploy
```

## Local D1 Workflow

Cloudflare D1 local development uses SQLite, but Wrangler owns the local database file. It is persisted under `.wrangler/state/v3/d1`, which is ignored by git.

Prefer `wrangler d1` commands instead of opening the SQLite file directly. The dev server and Wrangler commands can lock the database file, so run local D1 commands one at a time.

Generate migrations from the Drizzle schema:

```bash
pnpm db:generate
```

Apply migrations to the local D1 database:

```bash
pnpm db:migrate
```

Check for unapplied local migrations:

```bash
pnpm db:migrations:local
```

Run SQL against the local D1 database:

```bash
pnpm db:execute:local --command "SELECT name, type, sql FROM sqlite_master WHERE type IN ('table', 'index') ORDER BY type, name;"
```

See applied local migrations:

```bash
pnpm db:execute:local --command "SELECT id, name, applied_at FROM d1_migrations ORDER BY id;"
```

## Remote D1 Workflow

Check for unapplied remote migrations:

```bash
pnpm db:migrations:remote
```

Apply migrations to the remote D1 database:

```bash
pnpm db:migrate:remote
```

Run SQL against the remote D1 database:

```bash
pnpm db:execute:remote --command "SELECT id, name, applied_at FROM d1_migrations ORDER BY id;"
```

## Current D1 Schema

The first migration creates `artifacts`, one row per uploaded artifact.

- `id`: public artifact identifier
- `r2_key`: private R2 object key
- `created_at`: creation timestamp in milliseconds
- `expires_at`: expiration timestamp in milliseconds
- `size`: uploaded HTML size in bytes
- `content_type`: stored content type

The `artifacts_expires_at_idx` index supports expiry checks and later cleanup queries.

## Useful Commands

```bash
pnpm check
pnpm build
pnpm exec tsc --noEmit
pnpm wrangler deploy --dry-run
```

The R2 bucket is EU-scoped, so list R2 buckets with:

```bash
pnpm wrangler r2 bucket list --jurisdiction eu
```

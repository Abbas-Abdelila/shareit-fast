# shareit.fast

Sharing should be easy.

Your coding agent creates something useful.

Then comes the annoying part: **How do I show it to someone?**

That is why I built [shareit.fast](https://shareit.fast).

It turns one self-contained HTML artifact into a short link:

```txt
https://shareit.fast/a/K7mQ2xVp
```

No account. No project changes.

## Try it

Open [shareit.fast](https://shareit.fast) and give your agent one setup line:

- [Set up Claude Code](https://shareit.fast/setup/claude-code.md)
- [Set up OpenCode](https://shareit.fast/setup/opencode.md)

After that, run `/share` whenever you want to publish a prototype, report, diagram, presentation, or dashboard.

## How it works

```txt
HTML -> validation -> private R2 object -> sandboxed share page
```

1. The agent creates one complete, self-contained HTML document.
2. The Worker validates it and enforces a 10 MiB limit while reading the stream.
3. It generates a random eight-character base62 ID.
4. R2 creates the object only if that ID is free. Collisions get a new ID and another try.
5. The share page renders the artifact in a sandboxed iframe with an opaque origin.

Uploaded HTML never enters the application React tree. The API also serves it as `application/octet-stream`, not executable HTML.

## API

```bash
curl --fail-with-body \
  -H "Content-Type: text/html" \
  --data-binary @artifact.html \
  https://shareit.fast/api/artifacts
```

Response:

```json
{
  "id": "K7mQ2xVp",
  "url": "https://shareit.fast/a/K7mQ2xVp"
}
```

The document must include `<!doctype html>` and complete `html`, `head`, and `body` elements. CSS, JavaScript, images, fonts, and media must be embedded. External assets and local paths are rejected.

## Run it locally

You need Node.js 22.12 or newer and pnpm 10.11.

```bash
pnpm install
pnpm dev
```

Check everything:

```bash
pnpm check
pnpm test
pnpm exec tsc --noEmit
pnpm build
```

## Deploy it

Development and production use separate Cloudflare Workers, R2 buckets, and D1 databases.

```bash
pnpm cf-typegen
pnpm db:migrate:production
pnpm deploy:production
```

`build:production` sets `CLOUDFLARE_ENV=production` before Vite creates the deployment package.

## Current limits

Links are unlisted, not private.

The D1 expiration schema is ready, but the live request path does not enforce automatic expiration yet. Rate limiting, abuse reporting, and scheduled cleanup are next.

Please do not publish secrets, credentials, private source code, or sensitive data.

## Built with

TanStack Start, React, Cloudflare Workers, R2, D1, Drizzle, Tailwind CSS, Effect, and TypeScript.

Read [APPROACH.md](./APPROACH.md) for the architecture, tradeoffs, and next steps.

## License

[MIT](./LICENSE)

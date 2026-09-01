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

When visual choices are missing, the supplied agent workflows use shared [design guidance](https://shareit.fast/setup/design-standard.md) to raise execution quality without overriding the user's brief or an artifact's existing design.

## How it works

```txt
HTML -> validation -> private R2 object -> sandboxed share page
```

1. The agent creates one complete, self-contained HTML document.
2. The Worker validates it and enforces a 10 MiB limit while reading the stream.
3. It generates a random eight-character base62 ID.
4. R2 creates the object only if that ID is free. Collisions get a new ID and another try.
5. The share page applies a restrictive CSP and renders the artifact in a sandboxed iframe with an opaque origin.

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
pnpm typecheck
pnpm build
```

## Deploy it

Development and production use separate Cloudflare Workers and R2 buckets.

```bash
pnpm cf-typegen
pnpm deploy:production
pnpm smoke:production
```

`build:production` sets `CLOUDFLARE_ENV=production` before Vite creates the deployment package.

## Current limits

Links are unlisted, not private.

Each publication is an immutable snapshot with a new URL. Artifacts currently persist until manually removed. Publishing is rate limited at the Cloudflare edge; abuse reporting remains planned before broader public use.

Please do not publish secrets, credentials, private source code, or sensitive data.

## Built with

TanStack Start, React, Cloudflare Workers, R2, Tailwind CSS, and TypeScript.

Read [APPROACH.md](./APPROACH.md) for the architecture, tradeoffs, and next steps.

## License

[MIT](./LICENSE)

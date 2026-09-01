# Engineering Approach

This document records the decisions behind the current shareit.fast implementation and separates shipped behavior from planned work.

## Product Boundary

shareit.fast solves one narrow problem: publish one self-contained HTML artifact and return a link that is easy to share.

The current product intentionally has no accounts, dashboards, editing, multi-file sites, collaboration, or server-side execution. The primary client is a coding agent using the same small HTTP API documented for humans.

## Request Flow

```txt
POST raw HTML
  -> enforce content type and 10 MiB streaming limit
  -> validate document shape and embedded resources
  -> allocate compact public ID
  -> conditionally create private R2 object
  -> return /a/:id URL

GET /a/:id
  -> load viewer shell
  -> fetch bytes from /api/artifacts/:id
  -> create local text/html Blob URL
  -> render inside sandboxed iframe
```

## Key Decisions

### Raw HTML API

The publish endpoint accepts a raw `text/html` body instead of multipart form data. Agents can call it with one `curl` command, and the server can enforce a byte limit while reading the stream. The request is rejected if it is empty, larger than 10 MiB, malformed UTF-8, structurally incomplete, or dependent on external assets.

`readArtifactUpload` is an ordinary async TypeScript function. It returns a discriminated result so expected upload failures remain explicit and typed without being thrown. The route translates each error code into its HTTP response.

### Compact IDs With Atomic Collision Handling

Public IDs contain eight characters from a case-sensitive base62 alphabet. Random bytes are rejection-sampled before alphabet mapping to avoid modulo bias.

Eight base62 characters provide about 47.6 bits of identifier space. That is appropriate for compact unlisted links, but it is not authentication. R2 receives every upload with an `etagDoesNotMatch: "*"` precondition, so two requests can never overwrite the same key. A collision returns `null`; the Worker generates another ID and retries up to five times.

`publishArtifact` owns ID allocation, R2 key construction, object metadata, conditional creation, and collision retries. The route remains responsible for HTTP responses and structured logging.

The homepage may show `sharing-should-be-easy` as marketing copy. Real artifact IDs never include that phrase.

### Sandboxed Browser Rendering

Uploaded content is active browser content and is treated as untrusted. The viewer fetches it as `application/octet-stream`, parses it inertly, and prepends a Content Security Policy before creating a local `text/html` Blob URL. The policy permits inline code and embedded `data:` or `blob:` resources while blocking network connections, forms, objects, and base URL changes. The viewer loads the Blob URL in an iframe with:

```html
<iframe sandbox="allow-scripts" />
```

The iframe does not receive `allow-same-origin`, forms, popups, downloads, or top-level navigation. Blob URLs are revoked when content changes or the viewer unmounts. Uploaded markup is never inserted with `dangerouslySetInnerHTML` or `srcDoc`.

The sandbox and CSP limit capabilities; they do not make malicious HTML harmless. Artifacts can still render deceptive interfaces, consume client resources, or navigate their own frame.

### Private Object Storage

R2 buckets are private and exposed only through the Worker binding. The content endpoint streams bytes with `Content-Type: application/octet-stream`, `X-Content-Type-Options: nosniff`, and `Cache-Control: no-store`. This keeps uploads from executing directly on the application origin and leaves room for deletion or future expiration enforcement.

### Environment Isolation

The root Wrangler configuration is development. `env.production` defines a separate Worker, R2 bucket, custom domain, and `APP_ENV` value. Because the Cloudflare Vite plugin flattens environments at build time, production builds explicitly set `CLOUDFLARE_ENV=production` before deployment.

### Runtime Verification

Unit tests cover artifact reading, validation, ID generation, and publication policy. A separate Cloudflare integration suite builds the Worker and exercises publication and retrieval through the real request handlers with an isolated local R2 binding.

A production smoke test checks the homepage and public setup documents, publishes and retrieves one artifact, verifies its viewer route, then deletes its R2 object in a `finally` block and confirms that retrieval returns `404`.

## Current Limitations

- Links are unlisted, not private or authenticated.
- Every publication is an immutable snapshot with a new URL.
- Artifacts persist until manually removed; automatic retention is intentionally deferred until product usage is clearer.
- Artifact publishing is rate limited at the Cloudflare edge. Views are not currently rate limited.
- There is no automated abuse-reporting or takedown workflow.
- The validator intentionally rejects network-loaded scripts, stylesheets, images, fonts, and media.

These boundaries are documented rather than hidden because they influence how the service should be evaluated and used.

## Next Steps

1. Add an abuse-reporting path before broader anonymous use.
2. Move rendering to a dedicated untrusted-content origin before introducing authenticated application state.
3. Introduce metadata storage only when stable links, versioning, or access-based lifecycle rules require it.

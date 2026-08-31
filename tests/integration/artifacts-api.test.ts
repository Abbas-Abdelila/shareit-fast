import { env, exports } from "cloudflare:workers";
import { reset } from "cloudflare:test";
import { afterEach, expect, it } from "vitest";

declare module "cloudflare:workers" {
	interface ProvidedEnv extends Env {}
}

declare global {
	namespace Cloudflare {
		interface GlobalProps {
			mainModule: { default: ExportedHandler<Env> };
		}
	}
}

const html = `<!doctype html>
<html>
<head><style>body { font-family: sans-serif; }</style></head>
<body><h1>Shared artifact</h1></body>
</html>`;

afterEach(() => reset());

it("publishes and retrieves an artifact through the Worker", async () => {
	const publishResponse = await exports.default.fetch(
		new Request("https://shareit.fast/api/artifacts", {
			method: "POST",
			headers: {
				"Content-Type": "text/html",
				"X-Shareit-Agent": "integration-test",
				"X-Shareit-Version": "1",
			},
			body: html,
		}),
	);

	expect(publishResponse.status).toBe(201);
	expect(publishResponse.headers.get("Cache-Control")).toBe("no-store");

	const publication = (await publishResponse.json()) as {
		id: string;
		url: string;
	};
	expect(publication.id).toMatch(/^[A-Za-z0-9]{8}$/);
	expect(publication.url).toBe(
		`https://shareit.fast/a/${publication.id}`,
	);

	const stored = await env.ARTIFACTS.get(
		`artifacts/${publication.id}.html`,
	);
	expect(stored).not.toBeNull();
	expect(await stored?.text()).toBe(html);
	expect(stored?.customMetadata).toEqual({
		agent: "integration-test",
		version: "1",
	});

	const contentResponse = await exports.default.fetch(
		`https://shareit.fast/api/artifacts/${publication.id}`,
	);
	expect(contentResponse.status).toBe(200);
	expect(contentResponse.headers.get("Content-Type")).toBe(
		"application/octet-stream",
	);
	expect(contentResponse.headers.get("X-Content-Type-Options")).toBe(
		"nosniff",
	);
	expect(contentResponse.headers.get("Cache-Control")).toBe("no-store");
	expect(contentResponse.headers.get("Content-Length")).toBe(
		new TextEncoder().encode(html).byteLength.toString(),
	);
	expect(new TextDecoder().decode(await contentResponse.arrayBuffer())).toBe(html);
});

it("rejects an invalid artifact without storing it", async () => {
	const response = await exports.default.fetch(
		new Request("https://shareit.fast/api/artifacts", {
			method: "POST",
			headers: { "Content-Type": "text/html" },
			body: "<h1>Incomplete</h1>",
		}),
	);

	expect(response.status).toBe(422);
	expect(await response.json()).toMatchObject({ code: "InvalidArtifact" });
	expect((await env.ARTIFACTS.list()).objects).toHaveLength(0);
});

it("returns 404 for an unknown artifact", async () => {
	const response = await exports.default.fetch(
		"https://shareit.fast/api/artifacts/NotFound",
	);

	expect(response.status).toBe(404);
	expect(await response.json()).toEqual({ error: "Artifact not found" });
});

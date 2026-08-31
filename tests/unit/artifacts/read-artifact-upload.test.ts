import { expect, it } from "vitest";
import { readArtifactUpload } from "#/artifacts/read-artifact-upload";

it("reads an HTML document", async () => {
	const html = "<h1>Hello, world!</h1>";
	const request = new Request("http://localhost/api/artifacts", {
		method: "POST",
		headers: { "content-type": "text/html" },
		body: html,
	});

	const result = await readArtifactUpload(request);

	expect(result.ok).toBe(true);
	if (result.ok) {
		expect(new TextDecoder().decode(result.html)).toBe(html);
	}
});

it("rejects a non-HTML document", async () => {
	const request = new Request("http://localhost/api/artifacts", {
		method: "POST",
		headers: { "content-type": "text/plain" },
		body: "Hello",
	});

	const result = await readArtifactUpload(request);

	expect(result).toEqual({
		ok: false,
		error: { code: "UnsupportedContentType" },
	});
});

it("rejects an oversized streamed document without a content length", async () => {
	const request = new Request("http://localhost/api/artifacts", {
		method: "POST",
		headers: { "content-type": "text/html" },
		body: new ReadableStream({
			start(controller) {
				controller.enqueue(new Uint8Array(10 * 1024 * 1024));
				controller.enqueue(new Uint8Array(1));
				controller.close();
			},
		}),
		duplex: "half",
	} as RequestInit & { duplex: "half" });

	const result = await readArtifactUpload(request);

	expect(result).toEqual({
		ok: false,
		error: { code: "ArtifactTooLarge" },
	});
});

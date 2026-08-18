import { Effect } from "effect";
import { expect, it } from "vitest";
import { readArtifact } from "./read-artifact";

it("reads an HTML document", async () => {
	const html = "<h1>Hello, world!</h1>";
	const request = new Request("http://localhost/api/artifacts", {
		method: "POST",
		headers: { "content-type": "text/html" },
		body: html,
	});

	const bytes = await Effect.runPromise(readArtifact(request));

	expect(new TextDecoder().decode(bytes)).toBe(html);
});

it("rejects a non-HTML document", async () => {
	const request = new Request("http://localhost/api/artifacts", {
		method: "POST",
		headers: { "content-type": "text/plain" },
		body: "Hello",
	});

	const error = await Effect.runPromise(
		readArtifact(request).pipe(Effect.flip),
	);

	expect(error._tag).toBe("UnsupportedContentType");
});

import { expect, it, vi } from "vitest";
import { publishArtifact } from "#/artifacts/publish-artifact";

const html = new TextEncoder().encode("<!doctype html><html></html>").buffer;
const storedObject = { key: "stored" } as R2Object;

it("publishes an artifact with an unused ID", async () => {
	const put = vi.fn().mockResolvedValue(storedObject);

	const result = await publishArtifact(
		{ put },
		{ html, agent: "opencode", version: "1" },
	);

	expect(result).toMatch(/^[A-Za-z0-9]{8}$/);
	expect(put).toHaveBeenCalledOnce();
	expect(put).toHaveBeenCalledWith(
		`artifacts/${result}.html`,
		html,
		{
			onlyIf: { etagDoesNotMatch: "*" },
			httpMetadata: { contentType: "text/html; charset=utf-8" },
			customMetadata: { agent: "opencode", version: "1" },
		},
	);
});

it("retries when an artifact ID already exists", async () => {
	const put = vi
		.fn()
		.mockResolvedValueOnce(null)
		.mockResolvedValueOnce(storedObject);

	const result = await publishArtifact(
		{ put },
		{ html, agent: "unknown", version: "unknown" },
	);

	expect(result).toMatch(/^[A-Za-z0-9]{8}$/);
	expect(put).toHaveBeenCalledTimes(2);
	expect(put.mock.calls[1][0]).toBe(`artifacts/${result}.html`);
});

it("fails after exhausting artifact ID attempts", async () => {
	const put = vi.fn().mockResolvedValue(null);

	const result = await publishArtifact(
		{ put },
		{ html, agent: "unknown", version: "unknown" },
	);

	expect(result).toBeUndefined();
	expect(put).toHaveBeenCalledTimes(5);
});

it("propagates an R2 storage failure", async () => {
	const cause = new Error("R2 unavailable");
	const put = vi.fn().mockRejectedValue(cause);

	await expect(
		publishArtifact(
			{ put },
			{ html, agent: "unknown", version: "unknown" },
		),
	).rejects.toBe(cause);
});

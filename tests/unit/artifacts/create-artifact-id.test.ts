import { expect, it } from "vitest";
import { createArtifactId } from "#/artifacts/create-artifact-id";

it("creates a compact base62 artifact ID", () => {
	const id = createArtifactId();

	expect(id).toMatch(/^[A-Za-z0-9]{8}$/);
});

it("creates distinct artifact IDs across a sample", () => {
	const ids = new Set(Array.from({ length: 1_000 }, createArtifactId));

	expect(ids.size).toBe(1_000);
});

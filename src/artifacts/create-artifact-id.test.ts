import { expect, it } from "vitest";
import { createArtifactId } from "./create-artifact-id";

it("creates a compact base62 artifact ID", () => {
	const id = createArtifactId();

	expect(id).toMatch(/^[A-Za-z0-9]{8}$/);
});

it("creates distinct artifact IDs", () => {
	const ids = new Set(Array.from({ length: 1_000 }, createArtifactId));

	expect(ids.size).toBe(1_000);
});

import { expect, it } from "vitest";
import { createArtifactId } from "./create-artifact-id";

it("creates a playful artifact ID with a cryptographic suffix", () => {
	const id = createArtifactId();

	expect(id).toMatch(/^[a-z]+-[a-z]+-[a-f0-9]{32}$/);
});

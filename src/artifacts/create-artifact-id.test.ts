import { expect, it } from "vitest";
import { createArtifactId } from "./create-artifact-id";

it("creates a share-oriented artifact ID with a cryptographic suffix", () => {
	const id = createArtifactId();

	expect(id).toMatch(/^sharing-should-be-easy-[A-Za-z0-9_-]{16}$/);
});

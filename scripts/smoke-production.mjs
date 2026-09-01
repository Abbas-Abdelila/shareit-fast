import { spawnSync } from "node:child_process";

const origin = "https://shareit.fast";
const marker = `shareit-fast-smoke-${Date.now()}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><title>Smoke test</title><style>body{font-family:sans-serif}</style></head><body><main>${marker}</main></body></html>`;

let artifactId;

try {
	const publicPages = [
		["/", "<title>Share it Fast</title>"],
		["/setup/claude-code.md", "# Set up shareit.fast in Claude Code"],
		["/setup/opencode.md", "# Set up shareit.fast in OpenCode"],
		["/setup/design-standard.md", "# shareit.fast design guidance"],
	];

	for (const [path, expectedContent] of publicPages) {
		const response = await fetch(`${origin}${path}`);
		if (response.status !== 200) {
			throw new Error(`${path} returned ${response.status}`);
		}
		if (!(await response.text()).includes(expectedContent)) {
			throw new Error(`${path} did not include its expected content`);
		}
	}

	console.log("Verified public launch pages");

	const publicationResponse = await fetch(`${origin}/api/artifacts`, {
		method: "POST",
		headers: {
			"Content-Type": "text/html",
			"X-Shareit-Agent": "production-smoke-test",
			"X-Shareit-Version": "1",
		},
		body: html,
	});

	if (publicationResponse.status !== 201) {
		throw new Error(
			`Publication returned ${publicationResponse.status}: ${await publicationResponse.text()}`,
		);
	}

	const publication = await publicationResponse.json();
	if (typeof publication.id !== "string") {
		throw new Error("Publication response did not include an artifact ID");
	}

	artifactId = publication.id;
	const retrievalResponse = await fetch(
		`${origin}/api/artifacts/${artifactId}`,
	);

	if (retrievalResponse.status !== 200) {
		throw new Error(`Retrieval returned ${retrievalResponse.status}`);
	}

	if ((await retrievalResponse.text()) !== html) {
		throw new Error("Retrieved artifact did not match the publication");
	}

	const viewerResponse = await fetch(`${origin}/a/${artifactId}`);
	if (viewerResponse.status !== 200) {
		throw new Error(`Viewer returned ${viewerResponse.status}`);
	}
	if (!(await viewerResponse.text()).includes("Shared with shareit.fast")) {
		throw new Error("Viewer did not include its expected page title");
	}

	console.log(`Published, retrieved, and verified viewer route for ${artifactId}`);
} finally {
	if (artifactId) {
		const cleanup = spawnSync(
			"pnpm",
			[
				"exec",
				"wrangler",
				"r2",
				"object",
				"delete",
				`shareit-fast-artifacts/artifacts/${artifactId}.html`,
				"--remote",
				"--jurisdiction",
				"eu",
				"--force",
			],
			{ stdio: "inherit" },
		);

		if (cleanup.status !== 0) {
			throw new Error(`Could not clean up artifact ${artifactId}`);
		}

		const deletedResponse = await fetch(
			`${origin}/api/artifacts/${artifactId}`,
		);
		if (deletedResponse.status !== 404) {
			throw new Error(`Artifact ${artifactId} still exists after cleanup`);
		}

		console.log(`Deleted ${artifactId} and confirmed it is gone`);
	}
}

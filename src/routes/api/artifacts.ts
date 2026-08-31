import { env } from "cloudflare:workers";
import { createFileRoute } from "@tanstack/react-router";
import { publishArtifact } from "#/artifacts/publish-artifact";
import { readArtifactUpload } from "#/artifacts/read-artifact-upload";
import { validateArtifact } from "#/artifacts/validate-artifact";

const ARTIFACT_ERROR_RESPONSES = {
	UnsupportedContentType: {
		status: 415,
		message: "Expected HTML document",
	},
	EmptyArtifact: {
		status: 400,
		message: "HTML document cannot be empty",
	},
	ArtifactTooLarge: {
		status: 413,
		message: "HTML document exceeds the maximum limit of 10 MiB",
	},
	ArtifactReadError: {
		status: 500,
		message: "Error reading HTML document",
	},
} as const;

const ARTIFACT_STORAGE_ERROR = {
	code: "ArtifactStorageError",
	error: "Could not publish the HTML artifact.",
} as const;

export const Route = createFileRoute("/api/artifacts")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				const upload = await readArtifactUpload(request);

				if (!upload.ok) {
					const response = ARTIFACT_ERROR_RESPONSES[upload.error.code];
					return Response.json(
						{ code: upload.error.code, error: response.message },
						{ status: response.status },
					);
				}

				const issues = validateArtifact(upload.html);
				if (issues.length > 0) {
					return Response.json(
						{
							code: "InvalidArtifact",
							error: "The HTML artifact is incomplete or not self-contained.",
							issues,
						},
						{ status: 422 },
					);
				}

				const agent = request.headers.get("x-shareit-agent") ?? "unknown";
				let id: string | undefined;
				try {
					id = await publishArtifact(env.ARTIFACTS, {
						html: upload.html,
						agent,
						version: request.headers.get("x-shareit-version") ?? "unknown",
					});
				} catch (error) {
					console.error(
						JSON.stringify({
							message: "artifact upload failed",
							error: error instanceof Error ? error.message : String(error),
						}),
					);
					return Response.json(ARTIFACT_STORAGE_ERROR, { status: 500 });
				}

				if (!id) {
					console.error(
						JSON.stringify({ message: "artifact ID allocation exhausted" }),
					);
					return Response.json(ARTIFACT_STORAGE_ERROR, { status: 500 });
				}

				const url = new URL(`/a/${id}`, request.url).toString();
				console.log(
					JSON.stringify({
						message: "artifact published",
						id,
						size: upload.html.byteLength,
						agent,
					}),
				);

				return Response.json(
					{ id, url },
					{
						status: 201,
						headers: { "Cache-Control": "no-store" },
					},
				);
			},
		},
	},
});

import { env } from "cloudflare:workers";
import { createFileRoute } from "@tanstack/react-router";
import { Effect } from "effect";
import { createArtifactId } from "#/artifacts/create-artifact-id";
import { readArtifact } from "#/artifacts/read-artifact";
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

const MAX_ID_ATTEMPTS = 5;

export const Route = createFileRoute("/api/artifacts")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				const result = await Effect.runPromise(
					readArtifact(request).pipe(
						Effect.match({
							onFailure: (error) => ({ ok: false, error }) as const,
							onSuccess: (html) => ({ ok: true, html }) as const,
						}),
					),
				);

				if (!result.ok) {
					const response = ARTIFACT_ERROR_RESPONSES[result.error._tag];
					return Response.json(
						{ code: result.error._tag, error: response.message },
						{ status: response.status },
					);
				}

				const issues = validateArtifact(result.html);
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

				let id: string | undefined;

				try {
					for (let attempt = 0; attempt < MAX_ID_ATTEMPTS; attempt++) {
						const candidate = createArtifactId();
						const stored = await env.ARTIFACTS.put(
							`artifacts/${candidate}.html`,
							result.html,
							{
								onlyIf: { etagDoesNotMatch: "*" },
								httpMetadata: { contentType: "text/html; charset=utf-8" },
								customMetadata: {
									agent: request.headers.get("x-shareit-agent") ?? "unknown",
									version:
										request.headers.get("x-shareit-version") ?? "unknown",
								},
							},
						);

						if (stored) {
							id = candidate;
							break;
						}
					}
				} catch (error) {
					console.error(
						JSON.stringify({
							message: "artifact upload failed",
							error: error instanceof Error ? error.message : String(error),
						}),
					);
					return Response.json(
						{
							code: "ArtifactStorageError",
							error: "Could not publish the HTML artifact.",
						},
						{ status: 500 },
					);
				}

				if (!id) {
					console.error(
						JSON.stringify({ message: "artifact ID allocation exhausted" }),
					);
					return Response.json(
						{
							code: "ArtifactStorageError",
							error: "Could not publish the HTML artifact.",
						},
						{ status: 500 },
					);
				}

				const url = new URL(`/a/${id}`, request.url).toString();
				console.log(
					JSON.stringify({
						message: "artifact published",
						id,
						size: result.html.byteLength,
						agent: request.headers.get("x-shareit-agent") ?? "unknown",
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

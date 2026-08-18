import { env } from "cloudflare:workers";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/artifacts/$id")({
	server: {
		handlers: {
			GET: async ({ params }) => {
				const artifact = await env.ARTIFACTS.get(`artifacts/${params.id}.html`);

				if (!artifact) {
					return Response.json(
						{ error: "Artifact not found" },
						{ status: 404 },
					);
				}

				return new Response(artifact.body, {
					headers: {
						"Cache-Control": "public, max-age=31536000, immutable",
						"Content-Length": artifact.size.toString(),
						"Content-Type": "application/octet-stream",
						"X-Content-Type-Options": "nosniff",
					},
				});
			},
		},
	},
});

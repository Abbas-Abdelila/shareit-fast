import { createArtifactId } from "./create-artifact-id";

const MAX_ID_ATTEMPTS = 5;

type ArtifactBucket = Pick<R2Bucket, "put">;

type PublishArtifactInput = {
	html: ArrayBuffer;
	agent: string;
	version: string;
};

export async function publishArtifact(
	bucket: ArtifactBucket,
	artifact: PublishArtifactInput,
): Promise<string | undefined> {
	for (let attempt = 0; attempt < MAX_ID_ATTEMPTS; attempt++) {
		const id = createArtifactId();
		const stored = await bucket.put(`artifacts/${id}.html`, artifact.html, {
			onlyIf: { etagDoesNotMatch: "*" },
			httpMetadata: { contentType: "text/html; charset=utf-8" },
			customMetadata: {
				agent: artifact.agent,
				version: artifact.version,
			},
		});

		if (stored) {
			return id;
		}
	}
}

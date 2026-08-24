import { Data, Effect } from "effect";

const MAX_ARTIFACT_SIZE = 10 * 1024 * 1024; // 10 MiB

class UnsupportedContentType extends Data.TaggedError(
	"UnsupportedContentType",
) {}

class EmptyArtifact extends Data.TaggedError("EmptyArtifact") {}

class ArtifactTooLarge extends Data.TaggedError("ArtifactTooLarge") {}

class ArtifactReadError extends Data.TaggedError("ArtifactReadError")<{
	readonly cause: unknown;
}> {}

export function readArtifact(request: Request) {
	return Effect.gen(function* () {
		const contentType = request.headers.get("content-type")?.split(";")[0];

		if (contentType !== "text/html") {
			return yield* Effect.fail(new UnsupportedContentType());
		}

		const contentLength = request.headers.get("content-length");

		if (contentLength && Number(contentLength) > MAX_ARTIFACT_SIZE) {
			return yield* Effect.fail(new ArtifactTooLarge());
		}

		const html = yield* Effect.tryPromise({
			try: () => readBoundedBody(request),
			catch: (cause) =>
				cause instanceof ArtifactTooLarge
					? cause
					: new ArtifactReadError({ cause }),
		});

		if (html.byteLength === 0) {
			return yield* Effect.fail(new EmptyArtifact());
		}

		if (html.byteLength > MAX_ARTIFACT_SIZE) {
			return yield* Effect.fail(new ArtifactTooLarge());
		}

		return html;
	});
}

async function readBoundedBody(request: Request) {
	if (!request.body) {
		return new ArrayBuffer(0);
	}

	const reader = request.body.getReader();
	const chunks: Uint8Array[] = [];
	let size = 0;

	while (true) {
		const { done, value } = await reader.read();

		if (done) {
			break;
		}

		size += value.byteLength;
		if (size > MAX_ARTIFACT_SIZE) {
			await reader.cancel();
			throw new ArtifactTooLarge();
		}

		chunks.push(value);
	}

	const body = new Uint8Array(size);
	let offset = 0;
	for (const chunk of chunks) {
		body.set(chunk, offset);
		offset += chunk.byteLength;
	}

	return body.buffer;
}

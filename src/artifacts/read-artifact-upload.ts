const MAX_ARTIFACT_SIZE = 10 * 1024 * 1024; // 10 MiB

type ArtifactReadError = {
	code:
		| "UnsupportedContentType"
		| "EmptyArtifact"
		| "ArtifactTooLarge"
		| "ArtifactReadError";
	cause?: unknown;
};

type ArtifactReadResult =
	| { ok: true; html: ArrayBuffer }
	| { ok: false; error: ArtifactReadError };

type BoundedBodyResult = { ok: true; html: ArrayBuffer } | { ok: false };

export async function readArtifactUpload(
	request: Request,
): Promise<ArtifactReadResult> {
	const contentType = request.headers.get("content-type")?.split(";")[0];

	if (contentType !== "text/html") {
		return { ok: false, error: { code: "UnsupportedContentType" } };
	}

	const contentLength = request.headers.get("content-length");

	if (contentLength && Number(contentLength) > MAX_ARTIFACT_SIZE) {
		return { ok: false, error: { code: "ArtifactTooLarge" } };
	}

	let body: BoundedBodyResult;
	try {
		body = await readBoundedBody(request);
	} catch (cause) {
		return { ok: false, error: { code: "ArtifactReadError", cause } };
	}

	if (!body.ok) {
		return { ok: false, error: { code: "ArtifactTooLarge" } };
	}

	if (body.html.byteLength === 0) {
		return { ok: false, error: { code: "EmptyArtifact" } };
	}

	return { ok: true, html: body.html };
}

async function readBoundedBody(request: Request): Promise<BoundedBodyResult> {
	if (!request.body) {
		return { ok: true, html: new ArrayBuffer(0) };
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
			return { ok: false };
		}

		chunks.push(value);
	}

	const body = new Uint8Array(size);
	let offset = 0;
	for (const chunk of chunks) {
		body.set(chunk, offset);
		offset += chunk.byteLength;
	}

	return { ok: true, html: body.buffer };
}

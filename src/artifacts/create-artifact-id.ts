export function createArtifactId() {
	const random = crypto.getRandomValues(new Uint8Array(12));
	const uniqueId = btoa(String.fromCharCode(...random))
		.replaceAll("+", "-")
		.replaceAll("/", "_")
		.replaceAll("=", "");

	return `sharing-should-be-easy-${uniqueId}`;
}

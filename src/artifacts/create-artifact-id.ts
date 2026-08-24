const ALPHABET =
	"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const ID_LENGTH = 8;
const UNBIASED_BYTE_LIMIT = Math.floor(256 / ALPHABET.length) * ALPHABET.length;

export function createArtifactId() {
	let id = "";

	while (id.length < ID_LENGTH) {
		const random = crypto.getRandomValues(
			new Uint8Array(ID_LENGTH - id.length),
		);

		for (const byte of random) {
			if (byte < UNBIASED_BYTE_LIMIT) {
				id += ALPHABET[byte % ALPHABET.length];
			}
		}
	}

	return id;
}

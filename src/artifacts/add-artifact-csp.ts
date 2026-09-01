const ARTIFACT_CSP = [
	"default-src 'none'",
	"script-src 'unsafe-inline' data: blob:",
	"style-src 'unsafe-inline' data: blob:",
	"img-src data: blob:",
	"font-src data: blob:",
	"media-src data: blob:",
	"frame-src data: blob:",
	"worker-src blob:",
	"connect-src 'none'",
	"object-src 'none'",
	"base-uri 'none'",
	"form-action 'none'",
].join("; ");

const CSP_META = `<meta http-equiv="Content-Security-Policy" content="${ARTIFACT_CSP}">`;

export function addArtifactCsp(html: string): string {
	const artifact = new DOMParser().parseFromString(html, "text/html");
	artifact.head.insertAdjacentHTML("afterbegin", CSP_META);
	return `<!doctype html>${artifact.documentElement.outerHTML}`;
}

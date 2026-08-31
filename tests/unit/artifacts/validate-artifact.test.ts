import { expect, it } from "vitest";
import { validateArtifact } from "#/artifacts/validate-artifact";

const encoder = new TextEncoder();

it("accepts a complete self-contained HTML artifact", () => {
	const html = `<!doctype html>
<html>
<head><style>body { background-image: url(data:image/svg+xml;base64,PHN2Zy8+); }</style></head>
<body><img alt="" src="data:image/png;base64,iVBORw0KGgo="><script>document.body.dataset.ready = "true";</script></body>
</html>`;

	expect(validateArtifact(encoder.encode(html).buffer as ArrayBuffer)).toEqual(
		[],
	);
});

it("explains incomplete documents and external dependencies", () => {
	const html = `<html><head><link rel="stylesheet" href="/styles.css"><style>@import "theme.css";</style></head><body><img src="https://example.com/image.png"><script src="/app.js"></body>`;

	expect(validateArtifact(encoder.encode(html).buffer as ArrayBuffer)).toEqual(
		expect.arrayContaining([
			expect.objectContaining({ code: "missing_doctype" }),
			expect.objectContaining({ code: "incomplete_html_element" }),
			expect.objectContaining({ code: "unclosed_script_element" }),
			expect.objectContaining({ code: "external_img_source" }),
			expect.objectContaining({ code: "external_script_source" }),
			expect.objectContaining({ code: "external_stylesheet" }),
			expect.objectContaining({ code: "external_css_import" }),
		]),
	);
});

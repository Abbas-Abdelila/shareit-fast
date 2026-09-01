// @vitest-environment jsdom

import { expect, it } from "vitest";
import { addArtifactCsp } from "#/artifacts/add-artifact-csp";

it("isolates artifact networking without changing its content", () => {
	const html =
		'<!doctype html><html><script>/* <head> is an example */</script><head data-symbol=">"><title>Artifact</title></head><body><script>document.body.dataset.ready = "true";</script></body></html>';

	const securedHtml = addArtifactCsp(html);

	expect(securedHtml).toContain(
		'<head><meta http-equiv="Content-Security-Policy"',
	);
	expect(securedHtml).toContain("/* <head> is an example */");
	expect(securedHtml).toContain("connect-src 'none'");
	expect(securedHtml).toContain("form-action 'none'");
	expect(securedHtml).toContain("script-src 'unsafe-inline' data: blob:");
	expect(securedHtml).toContain("img-src data: blob:");
	expect(securedHtml).toContain(
		'<title>Artifact</title></head><body><script>document.body.dataset.ready = "true";</script></body>',
	);
});

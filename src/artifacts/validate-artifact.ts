export type ArtifactIssue = {
	code: string;
	message: string;
};

const RESOURCE_SOURCE =
	/<(script|img|iframe|video|audio|source|track|embed|input)\b[^>]*\s(?:src|poster)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
const STYLESHEET_LINK =
	/<link\b[^>]*\brel\s*=\s*(?:"stylesheet"|'stylesheet'|stylesheet)[^>]*>/gi;
const ATTRIBUTE_VALUE = (name: string) =>
	new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i");

export function validateArtifact(bytes: ArrayBuffer): ArtifactIssue[] {
	let html: string;

	try {
		html = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
	} catch {
		return [
			{
				code: "invalid_utf8",
				message: "Encode the HTML document as UTF-8 before publishing.",
			},
		];
	}

	const issues: ArtifactIssue[] = [];
	const addIssue = (code: string, message: string) => {
		if (!issues.some((issue) => issue.code === code)) {
			issues.push({ code, message });
		}
	};

	if (!/^\s*<!doctype\s+html(?:\s[^>]*)?>/i.test(html)) {
		addIssue("missing_doctype", "Start the document with <!doctype html>.");
	}

	checkDocumentElement(html, "html", issues);
	checkDocumentElement(html, "head", issues);
	checkDocumentElement(html, "body", issues);
	checkPairedTags(html, "style", issues);
	checkPairedTags(html, "script", issues);

	for (const match of html.matchAll(RESOURCE_SOURCE)) {
		const tag = match[1].toLowerCase();
		const source = match[2] ?? match[3] ?? match[4] ?? "";
		if (!isEmbeddedSource(source)) {
			addIssue(
				`external_${tag}_source`,
				`Embed the <${tag}> resource in the HTML document instead of loading it from ${source || "an external path"}.`,
			);
		}
	}

	for (const match of html.matchAll(STYLESHEET_LINK)) {
		const href = readAttribute(match[0], "href");
		if (!href || !isEmbeddedSource(href)) {
			addIssue(
				"external_stylesheet",
				"Move stylesheet rules into a <style> element instead of linking to an external file.",
			);
		}
	}

	const styleBlocks = html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi);
	for (const match of styleBlocks) {
		checkCss(match[1], addIssue);
	}
	for (const match of html.matchAll(
		/\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi,
	)) {
		checkCss(match[1] ?? match[2] ?? "", addIssue);
	}

	return issues;
}

function checkDocumentElement(
	html: string,
	tag: "html" | "head" | "body",
	issues: ArtifactIssue[],
) {
	const hasOpeningTag = new RegExp(`<${tag}(?:\\s|>)`, "i").test(html);
	const hasClosingTag = new RegExp(`</${tag}\\s*>`, "i").test(html);

	if (!hasOpeningTag || !hasClosingTag) {
		issues.push({
			code: `incomplete_${tag}_element`,
			message: `Include complete <${tag}> and </${tag}> elements.`,
		});
	}
}

function checkPairedTags(
	html: string,
	tag: "style" | "script",
	issues: ArtifactIssue[],
) {
	const openingTags =
		html.match(new RegExp(`<${tag}(?:\\s|>)`, "gi"))?.length ?? 0;
	const closingTags =
		html.match(new RegExp(`</${tag}\\s*>`, "gi"))?.length ?? 0;

	if (openingTags !== closingTags) {
		issues.push({
			code: `unclosed_${tag}_element`,
			message: `Close every <${tag}> element with </${tag}>.`,
		});
	}
}

function checkCss(
	css: string,
	addIssue: (code: string, message: string) => void,
) {
	if (/@import\b/i.test(css)) {
		addIssue(
			"external_css_import",
			"Remove CSS @import rules and include those styles directly in the document.",
		);
	}

	for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
		if (!isEmbeddedSource(match[1])) {
			addIssue(
				"external_css_resource",
				"Embed files referenced by CSS url() as data URLs.",
			);
		}
	}
}

function readAttribute(tag: string, name: string) {
	const match = ATTRIBUTE_VALUE(name).exec(tag);
	return match?.[1] ?? match?.[2] ?? match?.[3];
}

function isEmbeddedSource(source: string) {
	const normalized = source.trim().toLowerCase();
	return normalized.startsWith("data:") || normalized.startsWith("#");
}

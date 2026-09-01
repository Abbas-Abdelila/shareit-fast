import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Link2 } from "lucide-react";
import { useEffect, useState } from "react";
import { addArtifactCsp } from "#/artifacts/add-artifact-csp";

export const Route = createFileRoute("/a/$id")({
	component: ArtifactPage,
	head: () => ({
		meta: [{ title: "Shared with shareit.fast" }],
	}),
});

function ArtifactPage() {
	const { id } = Route.useParams();
	const [artifactUrl, setArtifactUrl] = useState<string>();
	const [error, setError] = useState<string>();
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		const controller = new AbortController();
		let objectUrl: string | undefined;

		async function loadArtifact() {
			try {
				const response = await fetch(`/api/artifacts/${id}`, {
					signal: controller.signal,
				});
				if (!response.ok) {
					throw new Error(
						response.status === 404
							? "This page was not found."
							: "This page could not be loaded.",
					);
				}
				const bytes = await response.arrayBuffer();
				const html = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
				objectUrl = URL.createObjectURL(
					new Blob([addArtifactCsp(html)], { type: "text/html;charset=utf-8" }),
				);
				setArtifactUrl(objectUrl);
			} catch (loadError) {
				if (!controller.signal.aborted) {
					setError(
						loadError instanceof Error
							? loadError.message
							: "This page could not be loaded.",
					);
				}
			}
		}

		void loadArtifact();
		return () => {
			controller.abort();
			if (objectUrl) URL.revokeObjectURL(objectUrl);
		};
	}, [id]);

	async function copyLink() {
		await navigator.clipboard.writeText(window.location.href);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1800);
	}

	return (
		<main className="flex h-dvh flex-col overflow-hidden bg-white text-black">
			<header className="flex h-14 shrink-0 items-center justify-between gap-4 bg-white px-4 sm:px-6">
				<a
					className="paper-mono text-sm font-bold text-black no-underline"
					href="/"
				>
					shareit.<span className="text-[var(--brand)]">fast</span>
				</a>
				<div className="flex items-center gap-2">
					<button
						className="paper-mono inline-flex min-h-9 items-center gap-2 rounded-md px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
						onClick={copyLink}
						type="button"
					>
						{copied ? (
							<Check aria-hidden="true" size={15} />
						) : (
							<Copy aria-hidden="true" size={15} />
						)}
						{copied ? "Copied" : "Copy link"}
					</button>
				</div>
			</header>

			<section className="relative flex min-h-0 flex-1 bg-neutral-100 p-2 sm:p-3">
				{artifactUrl ? (
					<iframe
						className="h-full w-full rounded-lg bg-white ring-1 ring-black/10"
						referrerPolicy="no-referrer"
						sandbox="allow-scripts"
						src={artifactUrl}
						title="Shared artifact"
					/>
				) : (
					<div className="flex h-full w-full items-center justify-center rounded-lg bg-white ring-1 ring-black/10">
						{error ? (
							<div className="max-w-sm px-6 text-center">
								<h1 className="paper-mono text-2xl font-bold text-black">
									Nothing to show here.
								</h1>
								<p className="mt-3 leading-6 text-neutral-500">{error}</p>
								<a
									className="mt-6 inline-flex items-center gap-2 font-bold"
									href="/"
								>
									Go to shareit.fast <Link2 aria-hidden="true" size={16} />
								</a>
							</div>
						) : (
							<output className="paper-mono flex items-center gap-3 text-xs font-medium text-neutral-500">
								<span className="size-2 animate-pulse rounded-full bg-black" />
								Opening shared page
							</output>
						)}
					</div>
				)}
			</section>
		</main>
	);
}

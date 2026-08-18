import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

const INSTALLERS = [
	{
		name: "Claude Code",
		logo: "/logos/claude-code.svg",
		tone: "coral",
		prompt:
			"Read https://dev.shareit.fast/setup/claude-code.md and set up super-fast sharing in Claude Code.",
	},
	{
		name: "OpenCode",
		logo: "/logos/opencode.svg",
		tone: "violet",
		prompt:
			"Read https://dev.shareit.fast/setup/opencode.md and set up super-fast sharing in OpenCode.",
	},
] as const;

function Home() {
	return (
		<main className="flex min-h-dvh flex-col bg-white text-black">
			<header className="page-wrap flex h-18 shrink-0 items-center">
				<a
					className="paper-mono inline-flex text-base font-bold text-black no-underline"
					href="/"
				>
					shareit.<span className="text-[#d45f3f]">fast</span>
				</a>
			</header>

			<section className="page-wrap grid flex-1 content-center gap-12 py-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20 lg:py-12">
				<div className="text-center">
					<h1 className="paper-mono mx-auto max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.06em] text-black sm:text-5xl lg:text-[3.25rem]">
						<span className="lg:whitespace-nowrap">Your agent made it.</span>
						<br />
						<span className="font-medium">Now share it.</span>
					</h1>
					<p className="mx-auto mt-6 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
						Ever wanted to share something your agent made, but gave up halfway?
						Hit <code>/share</code> and get a link instantly.
					</p>
				</div>

				<div className="pt-8 lg:py-8 lg:pl-16">
					<p className="paper-mono text-lg font-bold tracking-[-0.03em] text-black">
						Set up shareit.fast
					</p>
					<p className="mt-2 text-sm leading-6 text-neutral-500">
						Choose your agent. Copy the line. Paste it into your session.
					</p>

					<div className="mt-6 grid gap-3">
						{INSTALLERS.map((installer) => (
							<Installer key={installer.name} {...installer} />
						))}
					</div>

					<p className="paper-mono mt-5 text-xs text-neutral-400">
						No account. No project changes.
					</p>
					<p className="mt-3 text-xs leading-5 text-neutral-500">
						Inspect the{" "}
						<a
							className="text-[#d45f3f] hover:text-[#a9472e]"
							href="/setup/opencode.md"
						>
							OpenCode command
						</a>{" "}
						or{" "}
						<a
							className="text-[#d45f3f] hover:text-[#a9472e]"
							href="/setup/claude-code.md"
						>
							Claude Code command
						</a>
						.
					</p>
				</div>
			</section>
		</main>
	);
}

function Installer({ name, logo, prompt, tone }: (typeof INSTALLERS)[number]) {
	const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
		"idle",
	);

	async function copyPrompt() {
		try {
			await navigator.clipboard.writeText(prompt);
			setCopyState("copied");
			window.setTimeout(() => setCopyState("idle"), 1800);
		} catch {
			setCopyState("error");
		}
	}

	return (
		<button
			className="group flex min-h-16 w-full items-center gap-4 rounded-xl border border-neutral-300 bg-white px-4 text-left text-black hover:border-neutral-500 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
			onClick={copyPrompt}
			type="button"
		>
			<span className="flex size-9 shrink-0 items-center justify-center">
				<img alt="" className="size-6" src={logo} />
			</span>
			<span className="min-w-0 flex-1">
				<span className="paper-mono block text-sm font-bold">{name}</span>
				<span className="mt-1 block text-xs text-neutral-500">
					{copyState === "copied"
						? "Setup line copied"
						: copyState === "error"
							? "Could not copy"
							: "Copy setup line"}
				</span>
			</span>
			{copyState === "copied" ? (
				<Check aria-hidden="true" className="text-black" size={18} />
			) : (
				<Copy
					aria-hidden="true"
					className={
						tone === "coral"
							? "text-neutral-400 group-hover:text-[#d45f3f]"
							: "text-neutral-400 group-hover:text-[#625b91]"
					}
					size={18}
				/>
			)}
		</button>
	);
}

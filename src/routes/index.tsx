import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, CornerDownLeft, Link2 } from "lucide-react";
import { useState } from "react";
import {
	Terminal,
	TerminalContent,
	TerminalHeader,
	TerminalTitle,
} from "#/components/ui/terminal";

export const Route = createFileRoute("/")({ component: Home });

const INSTALLERS = [
	{
		name: "Claude Code",
		logo: "/logos/claude-code.svg",
		prompt:
			"Read https://shareit.fast/setup/claude-code.md and set up super-fast sharing in Claude Code.",
	},
	{
		name: "OpenCode",
		logo: "/logos/opencode.svg",
		prompt:
			"Read https://shareit.fast/setup/opencode.md and set up super-fast sharing in OpenCode.",
	},
] as const;

function Home() {
	const [demoPressed, setDemoPressed] = useState(false);

	function sendDemoCommand() {
		setDemoPressed(true);
		window.setTimeout(() => setDemoPressed(false), 500);
	}

	return (
		<main className="flex min-h-dvh flex-col bg-white text-black">
			<header className="page-wrap flex h-18 shrink-0 items-center">
				<a
					className="paper-mono inline-flex text-base font-bold text-black no-underline"
					href="/"
				>
					shareit.<span className="text-[var(--brand)]">fast</span>
				</a>
			</header>

			<section className="page-wrap grid flex-1 content-center gap-12 py-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20 lg:py-12">
				<div className="text-center">
					<h1 className="paper-mono mx-auto max-w-3xl text-4xl font-bold leading-[1.12] tracking-[-0.055em] text-black sm:text-5xl lg:text-[3rem]">
						<span className="block">Want to share something</span>
						<span className="block font-medium">your agent made?</span>
					</h1>
					<p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-neutral-500 sm:text-base">
						Ever tried to share something, then gave up halfway because it was
						too much hassle? Not anymore with{" "}
						<span className="paper-mono font-semibold text-neutral-700">
							shareit.<span className="text-[var(--brand)]">fast</span>
						</span>
						.
					</p>
					<Terminal className="mx-auto mt-8 max-w-xl text-left">
						<TerminalHeader className="relative min-h-9">
							<div aria-hidden="true" className="flex items-center gap-1.5">
								<span className="size-2.5 rounded-full bg-[#ff5f57]" />
								<span className="size-2.5 rounded-full bg-[#febc2e]" />
								<span className="size-2.5 rounded-full bg-[#28c840]" />
							</div>
							<TerminalTitle className="absolute left-1/2 -translate-x-1/2">
								Agent session
							</TerminalTitle>
						</TerminalHeader>
						<TerminalContent className="space-y-3 text-[13px]">
							<div className="space-y-2 border-b border-neutral-100 pb-3 font-medium text-neutral-600">
								<div className="grid min-w-0 grid-cols-[3rem_minmax(0,1fr)] items-center gap-3">
									<span className="w-12 shrink-0 font-semibold text-[var(--brand)]">
										agent
									</span>
									<span>The prototype is now updated and ready.</span>
								</div>
							</div>
							<div className="grid min-w-0 grid-cols-[3rem_minmax(0,1fr)] items-center gap-3 font-medium text-neutral-700">
								<span className="w-12 shrink-0 font-semibold">you</span>
								<span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
									<span className="font-semibold text-[var(--brand)]">
										/share
									</span>
									<span className="text-neutral-400">
										I would like to show it to the team
									</span>
									<button
										aria-label="Send the example /share command"
										className={`inline-flex h-7 min-w-16 items-center justify-center gap-1.5 rounded-md border bg-white px-2 font-mono text-xs font-bold text-neutral-900 transition-[transform,box-shadow,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
											demoPressed
												? "translate-y-0.5 border-emerald-400 shadow-[0_0_0_3px_#d1fae5]"
												: "border-neutral-200 shadow-[0_2px_0_#d4d4d4] hover:-translate-y-px hover:shadow-[0_3px_0_#d4d4d4] active:translate-y-0.5 active:shadow-none"
										}`}
										onClick={sendDemoCommand}
										type="button"
									>
										<CornerDownLeft aria-hidden="true" size={12} />
										Enter
									</button>
								</span>
							</div>
							<div className="grid min-w-0 grid-cols-[3rem_minmax(0,1fr)] items-center gap-3 font-medium">
								<span className="w-12 shrink-0 font-semibold text-[var(--brand)]">
									agent
								</span>
								<span className="flex min-w-0 items-center gap-2">
									<Check
										aria-hidden="true"
										className="shrink-0 text-emerald-600"
										size={13}
									/>
									<span className="shrink-0 text-neutral-600">
										Here is a link:
									</span>
									<Link2
										aria-hidden="true"
										className="shrink-0 text-[var(--brand)]"
										size={13}
									/>
									<span className="break-all text-[var(--brand-hover)] underline decoration-[var(--brand-line)] underline-offset-2">
										shareit.fast/a/sharing-should-be-easy
									</span>
								</span>
							</div>
						</TerminalContent>
					</Terminal>
				</div>

				<div className="pt-8 lg:py-8 lg:pl-16">
					<p className="paper-mono text-lg font-bold tracking-[-0.03em] text-black">
						Add <span className="text-[var(--brand)]">/share</span> to your
						agent
					</p>
					<p className="mt-2 text-sm leading-6 text-neutral-500">
						Copy the setup line and paste it into your Claude Code or OpenCode
						terminal.
					</p>

					<div className="mt-6 grid gap-3">
						{INSTALLERS.map((installer) => (
							<Installer key={installer.name} {...installer} />
						))}
					</div>

					<p className="paper-mono mt-5 text-xs text-neutral-400">
						No account required.
					</p>
					<p className="mt-3 text-xs leading-5 text-neutral-500">
						Inspect the{" "}
						<a
							className="text-[var(--brand)] hover:text-[var(--brand-hover)]"
							href="/setup/claude-code.md"
						>
							Claude Code command
						</a>{" "}
						or{" "}
						<a
							className="text-[var(--brand)] hover:text-[var(--brand-hover)]"
							href="/setup/opencode.md"
						>
							OpenCode command
						</a>
						.
					</p>
				</div>
			</section>
		</main>
	);
}

function Installer({ name, logo, prompt }: (typeof INSTALLERS)[number]) {
	const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
		"idle",
	);

	async function copyPrompt() {
		try {
			await navigator.clipboard.writeText(prompt);
			setCopyState("copied");
			window.setTimeout(() => setCopyState("idle"), 4000);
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
				<span
					aria-live="polite"
					className="mt-1 block text-xs text-neutral-500"
				>
					{copyState === "copied"
						? `Copied. Paste it into your ${name} terminal.`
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
					className="text-neutral-400 group-hover:text-[var(--brand)]"
					size={18}
				/>
			)}
		</button>
	);
}

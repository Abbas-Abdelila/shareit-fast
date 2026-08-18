import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
	const router = createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0,
		defaultNotFoundComponent: () => (
			<main className="flex min-h-screen items-center justify-center px-6 text-center">
				<div>
					<p className="island-kicker">404</p>
					<h1 className="display-title mt-3 text-4xl font-bold text-[var(--sea-ink)]">
						This page is not here.
					</h1>
					<a className="mt-6 inline-block font-bold" href="/">
						Go to shareit.fast
					</a>
				</div>
			</main>
		),
	});

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}

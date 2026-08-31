import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [
		cloudflareTest({
			main: "./dist/server/index.js",
			wrangler: { configPath: "./wrangler.jsonc" },
		}),
	],
	test: {
		include: ["tests/integration/**/*.test.ts"],
	},
});

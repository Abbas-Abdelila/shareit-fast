CREATE TABLE `artifacts` (
	`id` text PRIMARY KEY NOT NULL,
	`r2_key` text NOT NULL,
	`created_at` integer NOT NULL,
	`expires_at` integer NOT NULL,
	`size` integer NOT NULL,
	`content_type` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `artifacts_expires_at_idx` ON `artifacts` (`expires_at`);
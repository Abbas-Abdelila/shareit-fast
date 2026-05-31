import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const artifacts = sqliteTable(
	"artifacts",
	{
		id: text("id").primaryKey(),
		r2Key: text("r2_key").notNull(),
		createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
		expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
		size: integer("size").notNull(),
		contentType: text("content_type").notNull(),
	},
	(table) => [index("artifacts_expires_at_idx").on(table.expiresAt)],
);

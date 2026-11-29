import { defineConfig } from "drizzle-kit";

// Neon runtime uses the pooled DATABASE_URL. Schema migrations must use the
// direct/unpooled DATABASE_URL_UNPOOLED. Keep the legacy Lovable variable only
// as a transition fallback; do not run migrations until the Neon baseline exists.
const migrationUrl = process.env.DATABASE_URL_UNPOOLED ?? process.env.LOVABLE_DB_MIGRATION_URL ?? "";

export default defineConfig({
  dialect: "postgresql",
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dbCredentials: {
    url: migrationUrl,
  },
});

import type { Config } from "drizzle-kit";

export default {
  schema: "./src/modules/**/*.schema.ts",
  out: "./database/drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
} satisfies Config;

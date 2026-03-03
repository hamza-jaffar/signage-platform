import {
  integer,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { tenants } from "@modules/auth/tenant.schema";
import { InferInsertModel } from "drizzle-orm";

export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenant_id: uuid("tenant_id")
    .notNull()
    .references(() => tenants.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  type: varchar("type", { length: 20 }).notNull(),
  filename: varchar("filename", { length: 255 }).notNull(),
  file_path: varchar("file_path", { length: 1024 }),
  file_size: integer("file_size"),
  storage_key: varchar("storage_key", { length: 512 }),
  duration: integer("duration"),
  checksum: varchar("checksum", { length: 255 }),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export type MediaType = InferInsertModel<typeof media>;

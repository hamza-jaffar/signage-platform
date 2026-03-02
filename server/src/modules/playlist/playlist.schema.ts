import {
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { tenants } from "@modules/auth/tenant.schema";
import { media } from "@modules/media/media.schema";
import { deviceGroup } from "@modules/device/device.schema";

export const playlist = pgTable("playlist", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenant_id: uuid("tenant_id")
    .notNull()
    .references(() => tenants.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const platlistItem = pgTable("playlist_item", {
  id: uuid("id").primaryKey().defaultRandom(),
  playlist_id: uuid("playlist_id")
    .notNull()
    .references(() => playlist.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  media_id: uuid("media_id")
    .notNull()
    .references(() => media.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  display_order: integer("display_order").notNull(),
  duration: integer("duration").notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const schedule = pgTable("schedule", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenant_id: uuid("tenant_id")
    .notNull()
    .references(() => tenants.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  device_group_id: uuid("device_group_id")
    .notNull()
    .references(() => deviceGroup.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  playlist_id: uuid("playlist_id")
    .notNull()
    .references(() => playlist.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  start_date: timestamp("start_date").notNull(),
  end_date: timestamp("end_date").notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

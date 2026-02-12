import {
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { tenants } from "./tenants";
import { media } from "./media";
import { InferInsertModel } from "drizzle-orm";

export const devices = pgTable("devices", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenant_id: uuid("tenant_id")
    .notNull()
    .references(() => tenants.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  name: varchar("name", { length: 255 }),
  location: varchar("location", { length: 255 }),
  device_token: text("device_token"),
  status: varchar("status", { length: 45 }).default("offline").notNull(),
  last_seen: timestamp("last_seen"),
  current_media_id: uuid("current_media_id").references(() => media.id, {
    onDelete: "set null",
    onUpdate: "set null",
  }),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const deviceGroup = pgTable("device_group", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenant_id: uuid("tenant_id")
    .notNull()
    .references(() => tenants.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  name: varchar("name", { length: 255 }),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const deviceGroupMemeber = pgTable(
  "device_group_member",
  {
    device_id: uuid("device_id")
      .notNull()
      .references(() => devices.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    group_id: uuid("group_id")
      .notNull()
      .references(() => deviceGroup.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
  },
  (table) => ({
    pk: primaryKey(table.device_id, table.group_id),
  }),
);

export type DeviceType = InferInsertModel<typeof devices>;
export type DeviceGroupType = InferInsertModel<typeof deviceGroup>;
export type DeviceGroupMemberType = InferInsertModel<typeof deviceGroupMemeber>;

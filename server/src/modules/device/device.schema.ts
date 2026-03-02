import {
  boolean,
  index,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { tenants } from "@modules/auth/tenant.schema";
import { media } from "@modules/media/media.schema";
import { InferInsertModel } from "drizzle-orm";

export const devices = pgTable(
  "devices",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    tenant_id: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),

    name: varchar("name", { length: 255 }),
    location: varchar("location", { length: 255 }),

    // Permanent identity after pairing
    device_token: text("device_token").unique(),

    // offline | online | revoked
    status: varchar("status", { length: 20 }).notNull().default("offline"),

    last_seen: timestamp("last_seen", { withTimezone: true }),

    // Pairing system
    pairing_code: text("pairing_code").unique(),
    pairing_expires_at: timestamp("pairing_expires_at", {
      withTimezone: true,
    }),

    current_media_id: uuid("current_media_id").references(() => media.id, {
      onDelete: "set null",
      onUpdate: "cascade",
    }),
    created_at: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
    updated_at: timestamp("updated_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    tenantIdx: index("devices_tenant_idx").on(table.tenant_id),
    statusIdx: index("devices_status_idx").on(table.status),
    lastSeenIdx: index("devices_last_seen_idx").on(table.last_seen),
  }),
);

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

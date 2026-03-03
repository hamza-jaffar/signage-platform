import {
  boolean,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { tenants } from "@modules/auth/tenant.schema";
import { deviceGroup } from "@modules/device/device.schema";
import { InferInsertModel } from "drizzle-orm";

export const emergencyAlerts = pgTable("emergency_alerts", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenant_id: uuid("tenant_id")
    .notNull()
    .references(() => tenants.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  group_id: uuid("group_id").references(() => deviceGroup.id, {
    onDelete: "cascade",
    onUpdate: "cascade",
  }),
  message: varchar("message", { length: 500 }).notNull(),
  type: varchar("type", { length: 50 }).notNull().default("general"),
  is_active: boolean("is_active").notNull().default(true),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export type EmergencyAlert = InferInsertModel<typeof emergencyAlerts>;

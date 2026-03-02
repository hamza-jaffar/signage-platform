import {
  boolean,
  index,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { tenants } from "./tenant.schema";
import { InferInsertModel } from "drizzle-orm";

/**
 * USERS TABLE
 */
export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenant_id: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    name: varchar("name", { length: 255 }).notNull(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    username: varchar("username", { length: 255 }).notNull().unique(),
    password_hash: text("password_hash").notNull(),
    email_verified_at: timestamp("email_verified_at"),
    created_at: timestamp("created_at").defaultNow().notNull(),
    updated_at: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    tenantIdx: index("users_tenant_id_idx").on(table.tenant_id),
  }),
);

/**
 * PASSWORD RESET TOKENS
 */
export const passwordResetTokens = pgTable(
  "password_reset_tokens",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    token: text("token").notNull().unique(),
    expires_at: timestamp("expires_at").notNull(),
    created_at: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    userIdx: index("password_reset_user_id_idx").on(table.user_id),
  }),
);

/**
 * USER LOGIN HISTORY
 */
export const userLoginHistory = pgTable(
  "user_login_history",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    ip_address: varchar("ip_address", { length: 45 }).notNull(),
    agent: text("agent"),
    login_at: timestamp("login_at").defaultNow().notNull(),
    success: boolean("success").default(true).notNull(),
  },
  (table) => ({
    userIdx: index("user_login_history_user_id_idx").on(table.user_id),
  }),
);

export type UserType = InferInsertModel<typeof users>;
export type passwordResetTokensType = InferInsertModel<
  typeof passwordResetTokens
>;
export type userLoginHistoryType = InferInsertModel<typeof userLoginHistory>;

import { db } from "@core/database/index";
import { tenants, TenantType } from "./tenant.schema";

export const createTenant = async (data: TenantType) => {
  const [tenant] = await db.insert(tenants).values(data).returning();
  return tenant;
};

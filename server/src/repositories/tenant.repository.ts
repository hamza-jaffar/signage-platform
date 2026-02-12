import { db } from "@database/index";
import { tenants, TenantType } from "@database/migrations/tenants";

export const createTenant = async (data: TenantType) => {
  const [tenant] = await db.insert(tenants).values(data).returning();
  return tenant;
};

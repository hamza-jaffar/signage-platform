import { db } from "@database/index";
import { devices, DeviceType } from "@database/migrations/devices";
import { desc, eq } from "drizzle-orm";

export const getDevices = async (
  page_size: number,
  offset: number,
  tenant_id: string,
) => {
  const devicesList = await db
    .select()
    .from(devices)
    .where(eq(devices.tenant_id, tenant_id))
    .limit(page_size)
    .offset(offset)
    .orderBy(desc(devices.created_at));

  return devicesList;
};

export const createDevice = async (data: DeviceType) => {
  const [device] = await db.insert(devices).values(data).returning();
  return device;
};

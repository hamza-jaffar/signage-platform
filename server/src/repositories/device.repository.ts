import { db } from "@database/index";
import { devices, DeviceType } from "@database/migrations/devices";

export const createDevice = async (data: DeviceType) => {
  const [device] = await db.insert(devices).values(data).returning();
  return device;
};

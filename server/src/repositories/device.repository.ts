import { db } from "@database/index";
import { devices, DeviceType } from "@database/migrations/devices";
import { deviceRequest } from "@schemas/device.schema";
import { and, desc, eq } from "drizzle-orm";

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

export const getDeviceById = async (id: string, tenant_id: string) => {
  const [device] = await db
    .select()
    .from(devices)
    .where(and(eq(devices.tenant_id, tenant_id), eq(devices.id, id)));

  return device;
};

export const createDevice = async (data: DeviceType) => {
  const [device] = await db.insert(devices).values(data).returning();
  return device;
};

export const updateDevice = async (
  id: string,
  tenant_id: string,
  data: deviceRequest,
) => {
  const [device] = await db
    .update(devices)
    .set({
      name: data.name,
      location: data.location,
      updated_at: new Date(),
    })
    .where(and(eq(devices.id, id), eq(devices.tenant_id, tenant_id)))
    .returning();
  return device;
};

export const deleteDevice = async (id: string, tenant_id: string) => {
  const device = await db
    .delete(devices)
    .where(and(eq(devices.tenant_id, tenant_id), eq(devices.id, id)));

  return device;
};

export const storePairingCode = async (
  id: string,
  tenant_id: string,
  pairing_key: string,
  expire_at: Date | undefined,
) => {
  const [device] = await db
    .update(devices)
    .set({
      pairing_code: pairing_key,
      pairing_expires_at: expire_at ?? null,
      updated_at: new Date(),
    })
    .where(and(eq(devices.id, id), eq(devices.tenant_id, tenant_id)))
    .returning();
  return device;
};

export const findDeviceByPairingCode = async (code: string) => {
  const [device] = await db
    .select()
    .from(devices)
    .where(eq(devices.pairing_code, code));
  return device;
};

export const storeTokenOfDevice = async (
  id: string,
  tenant_id: string,
  token: string,
) => {
  const [device] = await db
    .update(devices)
    .set({
      device_token: token,
      pairing_code: null,
      pairing_expires_at: null,
      updated_at: new Date(),
    })
    .where(and(eq(devices.id, id), eq(devices.tenant_id, tenant_id)))
    .returning();
  return device;
};

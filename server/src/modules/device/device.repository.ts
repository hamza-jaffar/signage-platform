import { db } from "@core/database/index";
import { devices, DeviceType, deviceGroupMemeber } from "./device.schema";
import { deviceRequest } from "../device/device.validation";
import { and, asc, desc, eq, ilike, or } from "drizzle-orm";

export const getDevices = async (
  page_size: number,
  offset: number,
  tenant_id: string,
  sort_key: string,
  short_order: "desc" | "asc",
  search: string,
) => {
  const order =
    // @ts-ignore
    short_order === "desc" ? desc(devices[sort_key]) : asc(devices[sort_key]);

  let whereCondition = eq(devices.tenant_id, tenant_id);

  if (search && search.length > 2) {
    const searchCondition = or(
      ilike(devices.name, `%${search}%`),
      ilike(devices.location, `%${search}%`),
      ilike(devices.status, `%${search}%`),
    );

    // @ts-ignore
    whereCondition = and(whereCondition, searchCondition);
  }

  const devicesList = await db
    .select()
    .from(devices)
    .where(whereCondition)
    .limit(page_size)
    .offset(offset)
    .orderBy(order);

  const total = await db.$count(devices, eq(devices.tenant_id, tenant_id));

  return { total, devicesList };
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
  expire_at: Date | undefined | null,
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

export const updateDeviceStatus = async (token: string, status: string) => {
  const [device] = await db
    .update(devices)
    .set({
      status: status,
      updated_at: new Date(),
    })
    .where(eq(devices.device_token, token))
    .returning();
  return device;
};

export const getDevicesByGroupId = async (groupId: string) => {
  const devicesList = await db
    .select({
      id: devices.id,
      name: devices.name,
      device_token: devices.device_token,
    })
    .from(devices)
    .innerJoin(deviceGroupMemeber, eq(devices.id, deviceGroupMemeber.device_id))
    .where(eq(deviceGroupMemeber.group_id, groupId));

  return devicesList;
};

export const getDeviceByToken = async (token: string) => {
  const [device] = await db
    .select()
    .from(devices)
    .where(eq(devices.device_token, token));

  return device;
};

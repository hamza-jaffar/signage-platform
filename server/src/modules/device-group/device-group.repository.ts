import { db } from "@core/database/index";
import {
  deviceGroup,
  deviceGroupMemeber,
  devices,
} from "@modules/device/device.schema";
import {
  createDeviceGroupSchemaType,
  updateDeviceGroupSchemaType,
} from "./device-group.validation";
import { and, desc, eq, sql } from "drizzle-orm";

export const getDeviceGroups = async (tenant_id: string) => {
  const data = await db
    .select({
      id: deviceGroup.id,
      name: deviceGroup.name,
      tenant_id: deviceGroup.tenant_id,
      created_at: deviceGroup.created_at,
      updated_at: deviceGroup.updated_at,
      total_devices: sql<number>`count(${devices.id})`.mapWith(Number),
      online_devices:
        sql<number>`count(${devices.id}) filter (where ${devices.status} = 'online')`.mapWith(
          Number,
        ),
      offline_devices:
        sql<number>`count(${devices.id}) filter (where ${devices.status} = 'offline')`.mapWith(
          Number,
        ),
    })
    .from(deviceGroup)
    .leftJoin(
      deviceGroupMemeber,
      eq(deviceGroup.id, deviceGroupMemeber.group_id),
    )
    .leftJoin(devices, eq(deviceGroupMemeber.device_id, devices.id))
    .where(eq(deviceGroup.tenant_id, tenant_id))
    .groupBy(deviceGroup.id)
    .orderBy(desc(deviceGroup.created_at));

  return data;
};

export const getDeviceGroupById = async (id: string, tenant_id: string) => {
  const [data] = await db
    .select()
    .from(deviceGroup)
    .where(and(eq(deviceGroup.id, id), eq(deviceGroup.tenant_id, tenant_id)));

  return data;
};

export const createDeviceGroup = async (
  tenant_id: string,
  data: createDeviceGroupSchemaType,
) => {
  const [newGroup] = await db
    .insert(deviceGroup)
    .values({
      name: data.name,
      tenant_id: tenant_id,
    })
    .returning();

  return newGroup;
};

export const updateDeviceGroup = async (
  id: string,
  tenant_id: string,
  data: updateDeviceGroupSchemaType,
) => {
  const [updated] = await db
    .update(deviceGroup)
    .set({
      ...data,
      updated_at: new Date(),
    })
    .where(and(eq(deviceGroup.id, id), eq(deviceGroup.tenant_id, tenant_id)))
    .returning();

  return updated;
};

export const deleteDeviceGroup = async (id: string, tenant_id: string) => {
  const [deleted] = await db
    .delete(deviceGroup)
    .where(and(eq(deviceGroup.id, id), eq(deviceGroup.tenant_id, tenant_id)))
    .returning();

  return deleted;
};

export const addDeviceToGroup = async (group_id: string, device_id: string) => {
  const [membership] = await db
    .insert(deviceGroupMemeber)
    .values({
      group_id,
      device_id,
    })
    .returning();

  return membership;
};

export const removeDeviceFromGroup = async (
  group_id: string,
  device_id: string,
) => {
  const [removed] = await db
    .delete(deviceGroupMemeber)
    .where(
      and(
        eq(deviceGroupMemeber.group_id, group_id),
        eq(deviceGroupMemeber.device_id, device_id),
      ),
    )
    .returning();

  return removed;
};

export const addDevicesToGroup = async (
  group_id: string,
  device_ids: string[],
) => {
  const values = device_ids.map((device_id) => ({
    group_id,
    device_id,
  }));

  const memberships = await db
    .insert(deviceGroupMemeber)
    .values(values)
    .onConflictDoNothing() // Avoid errors if already member
    .returning();

  return memberships;
};

export const getGroupMembers = async (group_id: string) => {
  const data = await db
    .select({
      device: devices,
    })
    .from(deviceGroupMemeber)
    .innerJoin(devices, eq(deviceGroupMemeber.device_id, devices.id))
    .where(eq(deviceGroupMemeber.group_id, group_id));

  return data.map((item) => item.device);
};

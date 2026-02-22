import { db } from "@database/index";
import {
  deviceGroup,
  deviceGroupMemeber,
  devices,
} from "@database/migrations/devices";
import {
  createDeviceGroupSchemaType,
  updateDeviceGroupSchemaType,
} from "@schemas/device-group.schema";
import { and, desc, eq, sql } from "drizzle-orm";

export const getDeviceGroups = async (tenant_id: string) => {
  const data = await db
    .select()
    .from(deviceGroup)
    .where(eq(deviceGroup.tenant_id, tenant_id))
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

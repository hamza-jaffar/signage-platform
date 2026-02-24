import { db } from "@database/index";
import { playlist, schedule } from "@database/migrations/playlist";
import { deviceGroup } from "@database/migrations/devices";
import { createScheduleSchemaType } from "@schemas/playlist.schema";
import { and, desc, eq } from "drizzle-orm";

export const getSchedules = async (tenant_id: string) => {
  const data = await db
    .select({
      id: schedule.id,
      name: schedule.name,
      description: schedule.description,
      start_date: schedule.start_date,
      end_date: schedule.end_date,
      created_at: schedule.created_at,
      updated_at: schedule.updated_at,
      playlist_id: schedule.playlist_id,
      device_group_id: schedule.device_group_id,
      playlist: {
        id: playlist.id,
        name: playlist.name,
      },
      device_group: {
        id: deviceGroup.id,
        name: deviceGroup.name,
      },
    })
    .from(schedule)
    .leftJoin(playlist, eq(schedule.playlist_id, playlist.id))
    .leftJoin(deviceGroup, eq(schedule.device_group_id, deviceGroup.id))
    .where(eq(schedule.tenant_id, tenant_id))
    .orderBy(desc(schedule.created_at));

  return data;
};

export const getScheduleById = async (id: string, tenant_id: string) => {
  const [data] = await db
    .select({
      id: schedule.id,
      name: schedule.name,
      description: schedule.description,
      start_date: schedule.start_date,
      end_date: schedule.end_date,
      created_at: schedule.created_at,
      updated_at: schedule.updated_at,
      playlist_id: schedule.playlist_id,
      device_group_id: schedule.device_group_id,
      playlist: {
        id: playlist.id,
        name: playlist.name,
      },
      device_group: {
        id: deviceGroup.id,
        name: deviceGroup.name,
      },
    })
    .from(schedule)
    .leftJoin(playlist, eq(schedule.playlist_id, playlist.id))
    .leftJoin(deviceGroup, eq(schedule.device_group_id, deviceGroup.id))
    .where(and(eq(schedule.id, id), eq(schedule.tenant_id, tenant_id)));

  return data;
};

export const createSchedule = async (
  tenant_id: string,
  data: createScheduleSchemaType,
) => {
  const [newSchedule] = await db
    .insert(schedule)
    .values({
      ...data,
      tenant_id: tenant_id,
    })
    .returning();

  return newSchedule;
};

export const updateSchedule = async (
  id: string,
  tenant_id: string,
  data: Partial<createScheduleSchemaType>,
) => {
  const [updated] = await db
    .update(schedule)
    .set({
      ...data,
      updated_at: new Date(),
    })
    .where(and(eq(schedule.id, id), eq(schedule.tenant_id, tenant_id)))
    .returning();

  return updated;
};

export const deleteSchedule = async (id: string, tenant_id: string) => {
  const [deleted] = await db
    .delete(schedule)
    .where(and(eq(schedule.id, id), eq(schedule.tenant_id, tenant_id)))
    .returning();

  return deleted;
};

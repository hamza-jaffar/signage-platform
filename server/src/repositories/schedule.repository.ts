import { db } from "@database/index";
import { schedule } from "@database/migrations/playlist";
import { createScheduleSchemaType } from "@schemas/playlist.schema";
import { and, desc, eq } from "drizzle-orm";

export const getSchedules = async (tenant_id: string) => {
  const data = await db
    .select()
    .from(schedule)
    .where(eq(schedule.tenant_id, tenant_id))
    .orderBy(desc(schedule.created_at));

  return data;
};

export const getScheduleById = async (id: string, tenant_id: string) => {
  const [data] = await db
    .select()
    .from(schedule)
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

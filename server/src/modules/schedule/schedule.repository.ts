import { db } from "@core/database/index";
import {
  platlistItem,
  playlist,
  schedule,
} from "@modules/playlist/playlist.schema";
import { media } from "@modules/media/media.schema";
import {
  devices,
  deviceGroup,
  deviceGroupMemeber,
} from "@modules/device/device.schema";
import { createScheduleSchemaType } from "@modules/playlist/playlist.validation";
import { and, desc, eq, lte, gte } from "drizzle-orm";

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

const groupScheduleData = (rows: any[]) => {
  if (!rows || rows.length === 0) return [];

  const scheduleMap = new Map();

  rows.forEach((row) => {
    if (!row.id) return;

    if (!scheduleMap.has(row.id)) {
      scheduleMap.set(row.id, {
        id: row.id,
        name: row.schedule_name,
        playlist: row.playlist,
        items: [],
      });
    }

    // items_data contains the flat fields for the playlist item and its media
    if (
      row.items_data &&
      (row.items_data.id || row.items_data.display_order !== undefined)
    ) {
      const scheduleId = row.id;
      const schedule = scheduleMap.get(scheduleId);

      // Use id for deduplication if available, otherwise fallback to display_order
      const itemId =
        row.items_data.id || `unknown-${row.items_data.display_order}`;
      const isDuplicate = schedule.items.some((i: any) => i.id === itemId);

      if (!isDuplicate) {
        schedule.items.push({
          id: itemId,
          display_order: row.items_data.display_order,
          duration: row.items_data.duration,
          media: {
            id: row.items_data.media_id,
            type: row.items_data.media_type,
            filename: row.items_data.media_filename,
            media_file_path: row.items_data.media_file_path,
            checksum: row.items_data.media_checksum,
          },
        });
      }
    }
  });

  return Array.from(scheduleMap.values());
};

export const getScheduleByDeviceToken = async (deviceToken: string) => {
  const now = new Date();
  const data = await db
    .select({
      id: schedule.id,
      schedule_name: schedule.name,
      playlist: {
        id: playlist.id,
        name: playlist.name,
      },
      items_data: {
        id: platlistItem.id,
        display_order: platlistItem.display_order,
        duration: platlistItem.duration,
        media_id: media.id,
        media_type: media.type,
        media_filename: media.filename,
        media_file_path: media.file_path,
        media_checksum: media.checksum,
      },
    })
    .from(schedule)
    .innerJoin(
      deviceGroupMemeber,
      eq(schedule.device_group_id, deviceGroupMemeber.group_id),
    )
    .innerJoin(devices, eq(deviceGroupMemeber.device_id, devices.id))
    .innerJoin(playlist, eq(schedule.playlist_id, playlist.id))
    .innerJoin(platlistItem, eq(playlist.id, platlistItem.playlist_id))
    .innerJoin(media, eq(platlistItem.media_id, media.id))
    .where(
      and(
        eq(devices.device_token, deviceToken),
        lte(schedule.start_date, now),
        gte(schedule.end_date, now),
      ),
    )
    .orderBy(platlistItem.display_order);

  return groupScheduleData(data);
};

export const getScheduleByDeviceId = async (deviceId: string) => {
  const now = new Date();
  const data = await db
    .select({
      id: schedule.id,
      schedule_name: schedule.name,
      playlist: {
        id: playlist.id,
        name: playlist.name,
      },
      items_data: {
        id: platlistItem.id,
        display_order: platlistItem.display_order,
        duration: platlistItem.duration,
        media_id: media.id,
        media_type: media.type,
        media_filename: media.filename,
        media_file_path: media.file_path,
        media_checksum: media.checksum,
      },
    })
    .from(schedule)
    .innerJoin(
      deviceGroupMemeber,
      eq(schedule.device_group_id, deviceGroupMemeber.group_id),
    )
    .innerJoin(playlist, eq(schedule.playlist_id, playlist.id))
    .innerJoin(platlistItem, eq(playlist.id, platlistItem.playlist_id))
    .innerJoin(media, eq(platlistItem.media_id, media.id))
    .where(
      and(
        eq(deviceGroupMemeber.device_id, deviceId),
        lte(schedule.start_date, now),
        gte(schedule.end_date, now),
      ),
    )
    .orderBy(platlistItem.display_order);

  return groupScheduleData(data);
};

export const getScheduleDetailsById = async (scheduleId: string) => {
  const data = await db
    .select({
      id: schedule.id,
      schedule_name: schedule.name,
      playlist: {
        id: playlist.id,
        name: playlist.name,
      },
      items_data: {
        id: platlistItem.id,
        display_order: platlistItem.display_order,
        duration: platlistItem.duration,
        media_id: media.id,
        media_type: media.type,
        media_filename: media.filename,
        media_file_path: media.file_path,
        media_checksum: media.checksum,
      },
    })
    .from(schedule)
    .innerJoin(playlist, eq(schedule.playlist_id, playlist.id))
    .innerJoin(platlistItem, eq(playlist.id, platlistItem.playlist_id))
    .innerJoin(media, eq(platlistItem.media_id, media.id))
    .where(eq(schedule.id, scheduleId))
    .orderBy(platlistItem.display_order);

  return groupScheduleData(data);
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

export const getSchedulesStartingNow = async () => {
  const now = new Date();
  const oneMinuteAgo = new Date(now.getTime() - 60000);

  const schedules = await db
    .select()
    .from(schedule)
    .where(
      and(
        lte(schedule.start_date, now),
        gte(schedule.start_date, oneMinuteAgo),
      ),
    );

  return schedules;
};

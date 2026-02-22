import { db } from "@database/index";
import {
  platlistItem,
  playlist,
  schedule,
} from "@database/migrations/playlist";
import {
  createPlaylistSchemaType,
  createScheduleSchemaType,
  updatePlaylistSchemaType,
} from "@schemas/playlist.schema";
import { asc, desc, eq, max } from "drizzle-orm";

export const createPlaylist = async (
  tx: any,
  req: createPlaylistSchemaType,
  tenant_id: string,
) => {
  const [data] = await tx
    .insert(playlist)
    .values({
      name: req.name,
      description: req.description,
      tenant_id: tenant_id,
    })
    .returning();

  return data;
};

export const createPlaylistItems = async (
  tx: any,
  items: {
    playlist_id: string;
    media_id: string;
    duration: number;
    display_order: number;
  }[],
) => {
  const data = await tx.insert(platlistItem).values(items).returning();

  return data;
};

export const getPlaylistById = async (playlist_id: string) => {
  const [data] = await db
    .select()
    .from(playlist)
    .where(eq(playlist.id, playlist_id));

  return data;
};

export const getPlaylists = async (tenant_id: string) => {
  const data = await db
    .select()
    .from(playlist)
    .where(eq(playlist.tenant_id, tenant_id))
    .orderBy(desc(playlist.created_at));

  return data;
};

export const getPlaylistItems = async (playlist_id: string) => {
  const data = await db
    .select()
    .from(platlistItem)
    .where(eq(platlistItem.playlist_id, playlist_id))
    .orderBy(asc(platlistItem.display_order));

  return data;
};

export const updatePlaylist = async (
  tx: any,
  playlist_id: string,
  data: updatePlaylistSchemaType,
) => {
  const [updated] = await tx
    .update(playlist)
    .set({
      ...data,
      updated_at: new Date(),
    })
    .where(eq(playlist.id, playlist_id))
    .returning();

  return updated;
};

export const getMaxDisplayOrder = async (playlist_id: string) => {
  const [data] = await db
    .select({ maxValue: max(platlistItem.display_order) })
    .from(platlistItem)
    .where(eq(platlistItem.playlist_id, playlist_id));

  return data?.maxValue ?? 0;
};

export const deletePlaylistItem = async (tx: any, item_id: string) => {
  const [data] = await tx
    .delete(platlistItem)
    .where(eq(platlistItem.id, item_id))
    .returning();

  return data;
};

export const deletePlaylist = async (tx: any, playlist_id: string) => {
  const [data] = await tx
    .delete(playlist)
    .where(eq(playlist.id, playlist_id))
    .returning();

  return data;
};

export const deletePlaylistItems = async (tx: any, playlist_id: string) => {
  const [data] = await tx
    .delete(platlistItem)
    .where(eq(platlistItem.playlist_id, playlist_id))
    .returning();

  return data;
};

export const createSchedule = async (
  tx: any,
  data: createScheduleSchemaType,
  tenant_id: string,
) => {
  const [newSchedule] = await tx
    .insert(schedule)
    .values({
      ...data,
      tenant_id: tenant_id,
    })
    .returning();

  return newSchedule;
};

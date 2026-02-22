import { db } from "@database/index";
import { platlistItem, playlist } from "@database/migrations/playlist";
import { createPlaylistSchemaType } from "@schemas/playlist.schema";
import { desc, eq } from "drizzle-orm";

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

export const getPlaylistItems = async (playlist_id: string) => {
  const [data] = await db
    .select()
    .from(platlistItem)
    .where(eq(platlistItem.playlist_id, playlist_id))
    .orderBy(desc(platlistItem.display_order));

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

import { logger } from "@utils/logger";
import {
  addMediaToPlaylistSchemaType,
  createPlaylistSchemaType,
  createScheduleSchemaType,
  updatePlaylistSchemaType,
} from "@schemas/playlist.schema";
import {
  createPlaylist,
  createPlaylistItems,
  deletePlaylist,
  deletePlaylistItems,
  getPlaylists,
  updatePlaylist,
  getPlaylistById,
  getMaxDisplayOrder,
  deletePlaylistItem,
  createSchedule,
} from "@repositories/playlist.repository";
import { db } from "@database/index";

export const store = async (
  req: createPlaylistSchemaType,
  tenant_id: string,
) => {
  try {
    return await db.transaction(async (tx) => {
      const playlist = await createPlaylist(tx, req, tenant_id);

      const items = await createPlaylistItems(
        tx,
        req.medias.map((media, index) => ({
          playlist_id: playlist.id,
          media_id: media.id,
          duration: media.duration,
          display_order: index + 1,
        })),
      );

      return { playlist, items };
    });
  } catch (error: any) {
    logger.error(`Fail to create playlist: ${error.message}`);
    throw error;
  }
};

export const index = async (tenant_id: string) => {
  try {
    return await getPlaylists(tenant_id);
  } catch (error: any) {
    logger.error(`Fail to get playlists: ${error.message}`);
    throw error;
  }
};

export const update = async (
  playlist_id: string,
  req: updatePlaylistSchemaType,
) => {
  try {
    return await db.transaction(async (tx) => {
      const updatedPlaylist = await updatePlaylist(tx, playlist_id, req);
      return updatedPlaylist;
    });
  } catch (error: any) {
    logger.error(`Fail to update playlist: ${error.message}`);
    throw error;
  }
};

export const addMedia = async (
  playlist_id: string,
  req: addMediaToPlaylistSchemaType,
) => {
  try {
    return await db.transaction(async (tx) => {
      const maxOrder = await getMaxDisplayOrder(playlist_id);

      const items = await createPlaylistItems(tx, [
        {
          playlist_id,
          media_id: req.media_id,
          duration: req.duration,
          display_order: maxOrder + 1,
        },
      ]);

      return items[0];
    });
  } catch (error: any) {
    logger.error(`Fail to add media to playlist: ${error.message}`);
    throw error;
  }
};

export const removeMedia = async (item_id: string) => {
  try {
    return await db.transaction(async (tx) => {
      return await deletePlaylistItem(tx, item_id);
    });
  } catch (error: any) {
    logger.error(`Fail to remove media from playlist: ${error.message}`);
    throw error;
  }
};

export const destroy = async (playlist_id: string) => {
  try {
    return await db.transaction(async (tx) => {
      const playlist = await deletePlaylist(tx, playlist_id);

      const items = await deletePlaylistItems(tx, playlist_id);

      return { playlist, items };
    });
  } catch (error: any) {
    logger.error(`Fail to delete playlist: ${error.message}`);
    throw error;
  }
};

export const schedule = async (
  tenant_id: string,
  req: createScheduleSchemaType,
) => {
  try {
    return await db.transaction(async (tx) => {
      const newSchedule = await createSchedule(tx, req, tenant_id);
      return newSchedule;
    });
  } catch (error: any) {
    logger.error(`Fail to schedule playlist: ${error.message}`);
    throw error;
  }
};

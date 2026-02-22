import { logger } from "@utils/logger";
import { createPlaylistSchemaType } from "@schemas/playlist.schema";
import {
  createPlaylist,
  createPlaylistItems,
  deletePlaylist,
  deletePlaylistItems,
} from "@repositories/playlist.repository";
import { db } from "@database/index";
import { Request } from "express";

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

export const index = async (req: Request) => {
  try {
  } catch (error: any) {
    logger.error(`Fail to get playlist: ${error.message}`);
    throw error;
  }
};

export const update = async (req: Request) => {
  try {
  } catch (error: any) {
    logger.error(`Fail to update playlist: ${error.message}`);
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

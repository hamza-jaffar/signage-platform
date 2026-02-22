import { logger } from "@utils/logger";
import { Request, Response } from "express";
import * as playlistService from "@services/playlist.service";
import {
  addMediaToPlaylistSchema,
  createPlaylistSchema,
  createScheduleSchema,
  updatePlaylistSchema,
} from "@schemas/playlist.schema";

export const store = async (req: Request, res: Response) => {
  try {
    const result = createPlaylistSchema.safeParse(req.body);

    if (!result.success) {
      logger.error("Playlist creation validation failed");
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }
    const response = await playlistService.store(
      result.data,
      req.user?.tenant_id,
    );
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to create playlist: ${error.message}`);
    res.status(500).json({
      message: "Error creating playlist. Please try again later",
    });
  }
};

export const index = async (req: Request, res: Response) => {
  try {
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const response = await playlistService.index(tenant_id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to get playlists: ${error.message}`);
    res.status(500).json({
      message: "Error getting playlist. Please try again later",
    });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = updatePlaylistSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await playlistService.update(id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to update playlist: ${error.message}`);
    res.status(500).json({
      message: "Error updating playlist. Please try again later",
    });
  }
};

export const addMedia = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = addMediaToPlaylistSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await playlistService.addMedia(id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to add media to playlist: ${error.message}`);
    res.status(500).json({
      message: "Error adding media to playlist. Please try again later",
    });
  }
};

export const removeMedia = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string; // This is playlist_item_id
    const response = await playlistService.removeMedia(id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to remove media from playlist: ${error.message}`);
    res.status(500).json({
      message: "Error removing media from playlist. Please try again later",
    });
  }
};

export const destroy = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const response = await playlistService.destroy(id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to delete playlist: ${error.message}`);
    res.status(500).json({
      message: "Error deleting playlist. Please try again later",
    });
  }
};

export const schedule = async (req: Request, res: Response) => {
  try {
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = createScheduleSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await playlistService.schedule(tenant_id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to schedule playlist: ${error.message}`);
    res.status(500).json({
      message: "Error scheduling playlist. Please try again later",
    });
  }
};

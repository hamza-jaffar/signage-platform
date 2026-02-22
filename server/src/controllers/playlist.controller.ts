import { logger } from "@utils/logger";
import { Request, Response } from "express";
import * as playlistService from "@services/playlist.service";
import { createPlaylistSchema } from "@schemas/playlist.schema";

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
    const response = await playlistService.index(req);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to get playlist: ${error.message}`);
    res.status(500).json({
      message: "Error getting playlist. Please try again later",
    });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
  } catch (error: any) {
    logger.error(`Fail to update playlist: ${error.message}`);
    res.status(500).json({
      message: "Error updating playlist. Please try again later",
    });
  }
};

export const destroy = async (req: Request, res: Response) => {
  try {
    const idParam = req.params.id;
    if (Array.isArray(idParam)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const id = idParam;
    const response = await playlistService.destroy(id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to delete playlist: ${error.message}`);
    res.status(500).json({
      message: "Error deleting playlist. Please try again later",
    });
  }
};

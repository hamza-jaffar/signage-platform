import { getMedia, storeMedia } from "@repositories/media.repository";
import type { DefaultMediaData } from "@apptypes/media";
import { logger } from "@config/logger";
import { Request } from "express";

export const store = async (req: Request) => {
  try {
    if (!req.file) {
      throw new Error("No file provided");
    }

    let type: string = "other";

    if (req.file.mimetype.startsWith("image/")) {
      type = "image";
    } else if (req.file.mimetype.startsWith("video/")) {
      type = "video";
    } else if (req.file.mimetype.startsWith("audio/")) {
      type = "audio";
    }

    const mediaData: DefaultMediaData = {
      type,
      filename: req.file.filename,
      file_path: `${process.env.MEDIA_URL}/uploads/${encodeURIComponent(req.file.filename)}`,
      file_size: req.file.size,
    };

    const response = await storeMedia(mediaData, req.user?.tenant_id);

    return response;
  } catch (error: any) {
    logger.error(`Error storing media: ${error.message}`);
    throw error;
  }
};

export const get = async (req: Request) => {
  try {
    const response = await getMedia(req.user?.tenant_id);
    return response;
  } catch (error: any) {
    logger.error(`Error getting media: ${error.message}`);
    throw error;
  }
};

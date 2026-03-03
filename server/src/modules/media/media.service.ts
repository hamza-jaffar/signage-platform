import { getMedia, storeMedia, deleteMedia } from "./media.repository";
import type { DefaultMediaData } from "@shared/types/media";
import { logger } from "@core/config/logger";
import { Request } from "express";
import { getStorageProvider } from "@core/providers/storage/storage.service";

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

    // Generate a unique filename with a timestamp prefix
    const uniqueFilename = `${Date.now()}-${req.file.originalname}`;
    // Use a folder prefix as the key for cloud providers
    const key = `media/${uniqueFilename}`;

    const storage = getStorageProvider();
    const publicUrl = await storage.upload({
      buffer: req.file.buffer,
      filename: uniqueFilename,
      mimetype: req.file.mimetype,
      key,
    });

    const mediaData: DefaultMediaData = {
      type,
      filename: uniqueFilename,
      file_path: publicUrl,
      file_size: req.file.size,
      storage_key: key,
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

export const destroy = async (req: Request) => {
  try {
    const { id } = req.params;
    const tenantId = req.user?.tenant_id;

    // Fetch media record to get the storage key
    const mediaRecord = await getMedia(tenantId);
    const item = mediaRecord.find((m) => m.id === id);

    if (!item) {
      throw new Error("Media not found");
    }

    if (item.storage_key) {
      const storage = getStorageProvider();
      await storage.delete(item.storage_key);
    }

    await deleteMedia(id as string, tenantId);
    return { message: "Media deleted successfully" };
  } catch (error: any) {
    logger.error(`Error deleting media: ${error.message}`);
    throw error;
  }
};

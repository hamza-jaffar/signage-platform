import { logger } from "@config/logger";
import { Request, Response } from "express";
import * as mediaService from "@services/media.service";

export const upload = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const response = await mediaService.store(req);

    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to upload file: ${error.message}`);
    res.status(500).json({
      message: "Error uploading file. Please try again later",
    });
  }
};

export const get = async (req: Request, res: Response) => {
  try {
    const response = await mediaService.get(req);

    return res.json(response);
  } catch (error: any) {
    logger.error(`Fail to get media: ${error.message}`);
    res.status(500).json({
      message: "Error getting media. Please try again later",
    });
  }
};

import { createDeviceSchema } from "@schemas/device.schema";
import * as deviceService from "@services/device.service";
import { logger } from "@utils/logger";
import { Request, Response } from "express";

export const create = async (req: Request, res: Response) => {
  try {
    const result = createDeviceSchema.safeParse(req.body);

    if (!result.success) {
      logger.error("Device creation validation failed");
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await deviceService.create(
      result.data,
      req.user?.tenant_id,
    );

    return res.json(response);
  } catch (error: any) {
    logger.error(`Error creating device: ${error.message}`);
    res.status(500).json({
      message: "Error creating Device. Please try again later",
    });
  }
};

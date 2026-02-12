import { deviceSchema } from "@schemas/device.schema";
import * as deviceService from "@services/device.service";
import { logger } from "@utils/logger";
import { Request, Response } from "express";

// Get list of devices with pagination
export const index = async (req: Request, res: Response) => {
  try {
    const response = await deviceService.index(req);

    return res.json(response);
  } catch (error: any) {
    logger.error(`Error fetching devices: ${error.message}`);
    res.status(500).json({
      message: "Fail to fetch devices. Please try again later",
    });
  }
};

// Get single device
export const single = async (req: Request, res: Response) => {
  try {
    const idParam = req.params.id;
    if (Array.isArray(idParam)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const id = idParam;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const response = await deviceService.single(id, tenant_id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error fetching device: ${error.message}`);
    res.status(500).json({
      message: "Error fetching Device. Please try again later",
    });
  }
};

// Store new device
export const create = async (req: Request, res: Response) => {
  try {
    const result = deviceSchema.safeParse(req.body);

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

// Edit device
export const edit = async (req: Request, res: Response) => {
  try {
    const result = deviceSchema.safeParse(req.body);
    if (!result.success) {
      logger.error("Device creation validation failed");
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }
    const idParam = req.params.id;
    if (Array.isArray(idParam)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const id = idParam;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const response = await deviceService.edit(id, tenant_id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error editing device: ${error.message}`);
    res.status(500).json({
      message: "Error editing Device. Please try again later",
    });
  }
};

// Delete device
export const destory = async (req: Request, res: Response) => {
  try {
    const idParam = req.params.id;
    if (Array.isArray(idParam)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const id = idParam;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const response = await deviceService.destory(id, tenant_id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error deleting device: ${error.message}`);
    res.status(500).json({
      message: "Error deleting Device. Please try again later",
    });
  }
};

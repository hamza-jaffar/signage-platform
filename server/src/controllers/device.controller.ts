import {
  deviceSchema,
  generatePairingSchema,
  verifyPairingCodeSchema,
} from "@schemas/device.schema";
import * as deviceService from "@services/device.service";
import { logger } from "@config/logger";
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

// Generate Paring Code
export const generatePairingKey = async (req: Request, res: Response) => {
  try {
    const result = generatePairingSchema.safeParse(req.body);
    const idParam = req.params.id;
    const tenant_id = req.user?.tenant_id;

    if (!result.success) {
      logger.error("Generate Pairing Key validation failed");
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }
    if (Array.isArray(idParam)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const id = idParam;
    if (!tenant_id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const response = await deviceService.generatePairingCode(
      id,
      tenant_id,
      result.data.expire_at,
    );

    return res.json(response);
  } catch (error: any) {
    logger.error(`Error generating paring secret for device: ${error.message}`);
    res.status(500).json({
      message:
        "Error generating paring secret for Device. Please try again later",
    });
  }
};

// Verify Paring Code
export const verifyPairingCode = async (req: Request, res: Response) => {
  try {
    const result = verifyPairingCodeSchema.safeParse(req.body);

    if (!result.success) {
      logger.error("Device verifing validation failed");
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const verified = await deviceService.verifyPairingCode(result.data.code);

    // Return response base on status
    if (verified.status === true) {
      return res.json(verified.data);
    } else {
      return res.status(401).json({ message: verified.message });
    }
  } catch (error: any) {
    logger.error(`Error verifing paring code for device: ${error.message}`);
    res.status(500).json({
      message: "Error verifing paring code for Device. Please try again later",
    });
  }
};

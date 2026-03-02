import { createScheduleSchema } from "../playlist/playlist.validation";
import * as scheduleService from "./schedule.service";
import { logger } from "@core/config/logger";
import { Request, Response } from "express";

export const index = async (req: Request, res: Response) => {
  try {
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const response = await scheduleService.index(tenant_id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error fetching schedules: ${error.message}`);
    res.status(500).json({ message: "Error fetching schedules" });
  }
};

export const show = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const response = await scheduleService.show(id, tenant_id);
    if (!response)
      return res.status(404).json({ message: "Schedule not found" });

    return res.json(response);
  } catch (error: any) {
    logger.error(`Error fetching schedule: ${error.message}`);
    res.status(500).json({ message: "Error fetching schedule" });
  }
};

export const store = async (req: Request, res: Response) => {
  try {
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const result = createScheduleSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await scheduleService.store(tenant_id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error creating schedule: ${error.message}`);
    res.status(500).json({ message: "Error creating schedule" });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    // Partial update support via .partial() or manual selection
    const result = createScheduleSchema.partial().safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await scheduleService.update(id, tenant_id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error updating schedule: ${error.message}`);
    res.status(500).json({ message: "Error updating schedule" });
  }
};

export const destroy = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const response = await scheduleService.destroy(id, tenant_id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error deleting schedule: ${error.message}`);
    res.status(500).json({ message: "Error deleting schedule" });
  }
};

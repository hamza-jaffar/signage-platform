import { logger } from "@core/config/logger";
import { Request, Response } from "express";
import * as scheduleService from "@modules/schedule/schedule.service";

export const getContent = async (req: Request, res: Response) => {
  try {
    const deviceToken = req.deviceToken;

    if (!deviceToken) {
      return res.status(400).json({ message: "Device Token is required" });
    }

    const activeSchedules: any =
      await scheduleService.getScheduleByDeviceToken(deviceToken);

    if (!activeSchedules || activeSchedules.length === 0) {
      return res.json({ message: "No active schedule for this device" });
    }

    // The service already returns grouped and formatted schedules
    return res.json(activeSchedules[0]);
  } catch (error: any) {
    logger.error(`Error fetching content: ${error.message}`);
    return res.status(500).json({ message: error.message });
  }
};

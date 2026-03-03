import { logger } from "@core/config/logger";
import { Request, Response } from "express";
import * as scheduleService from "@modules/schedule/schedule.service";
import * as deviceRepository from "@modules/device/device.repository";
import * as alertRepository from "@modules/emergency-alert/alert.repository";
import { db } from "@core/database/index";
import { deviceGroupMemeber } from "@modules/device/device.schema";
import { eq } from "drizzle-orm";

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

export const getAlert = async (req: Request, res: Response) => {
  try {
    const deviceToken = req.deviceToken;

    if (!deviceToken) {
      return res.status(400).json({ message: "Device Token is required" });
    }

    const device = await deviceRepository.getDeviceByToken(deviceToken);
    if (!device) {
      return res.status(404).json({ message: "Device not found" });
    }

    // 1. Check for global active alert for this tenant
    const globalAlert = await alertRepository.getActiveAlert(device.tenant_id);
    if (globalAlert) {
      return res.json(globalAlert);
    }

    // 2. Check for group-specific active alerts for this device
    const groupMemberships = await db
      .select({ group_id: deviceGroupMemeber.group_id })
      .from(deviceGroupMemeber)
      .where(eq(deviceGroupMemeber.device_id, device.id));

    if (groupMemberships.length > 0) {
      for (const membership of groupMemberships) {
        const groupAlert = await alertRepository.getActiveAlert(
          device.tenant_id,
          membership.group_id,
        );
        if (groupAlert) {
          return res.json(groupAlert);
        }
      }
    }

    return res.json(null);
  } catch (error: any) {
    logger.error(`Error fetching alert: ${error.message}`);
    return res.status(500).json({ message: error.message });
  }
};

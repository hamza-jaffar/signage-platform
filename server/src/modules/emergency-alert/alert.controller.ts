import { Request, Response } from "express";
import * as alertRepository from "./alert.repository";
import * as alertHandler from "@core/providers/websocket/handlers/alert";
import { logger } from "@core/config/logger";

export const startAlert = async (req: Request, res: Response) => {
  try {
    const { message, type, group_id } = req.body;
    const tenantId = req.user?.tenant_id;

    if (!tenantId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    // 1. Deactivate any existing active alert for this tenant/group
    await alertRepository.deactivateAlert(tenantId, group_id);

    // 2. Create new active alert
    const alert = await alertRepository.createAlert({
      tenant_id: tenantId,
      message,
      type: type || "emergency",
      group_id: group_id || null,
      is_active: true,
    });

    // 3. Broadcast to WebSockets
    await alertHandler.broadcastAlert(tenantId, alert, group_id);

    logger.info(
      `Emergency alert started for tenant ${tenantId}${group_id ? ` and group ${group_id}` : ""}`,
    );

    return res.status(201).json(alert);
  } catch (error) {
    logger.error(`Error starting emergency alert: ${error}`);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const stopAlert = async (req: Request, res: Response) => {
  try {
    const { group_id } = req.body;
    const tenantId = req.user?.tenant_id;

    if (!tenantId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 1. Deactivate alerts for this tenant (and optionally group)
    await alertRepository.deactivateAlert(tenantId, group_id);

    // 2. Broadcast "clear" to WebSockets
    await alertHandler.broadcastAlertClear(tenantId, group_id);

    logger.info(
      `Emergency alert stopped for tenant ${tenantId}${group_id ? ` and group ${group_id}` : ""}`,
    );

    return res.json({ message: "Emergency alert cleared" });
  } catch (error) {
    logger.error(`Error stopping emergency alert: ${error}`);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getActiveAlert = async (req: Request, res: Response) => {
  try {
    const { group_id } = req.query;
    const tenantId = req.user?.tenant_id;

    if (!tenantId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const alert = await alertRepository.getActiveAlert(
      tenantId,
      group_id as string,
    );

    return res.json(alert || null);
  } catch (error) {
    logger.error(`Error fetching active alert: ${error}`);
    return res.status(500).json({ message: "Internal server error" });
  }
};

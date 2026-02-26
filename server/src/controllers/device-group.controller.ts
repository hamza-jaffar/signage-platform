import {
  addDeviceToGroupSchema,
  addDevicesToGroupSchema,
  createDeviceGroupSchema,
  updateDeviceGroupSchema,
} from "@schemas/device-group.schema";
import * as deviceGroupService from "@services/device-group.service";
import { logger } from "@config/logger";
import { Request, Response } from "express";

export const index = async (req: Request, res: Response) => {
  try {
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const response = await deviceGroupService.index(tenant_id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error fetching device groups: ${error.message}`);
    res.status(500).json({ message: "Error fetching device groups" });
  }
};

export const single = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const response = await deviceGroupService.single(id, tenant_id);
    if (!response) return res.status(404).json({ message: "Group not found" });

    return res.json(response);
  } catch (error: any) {
    logger.error(`Error fetching device group: ${error.message}`);
    res.status(500).json({ message: "Error fetching device group" });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const result = createDeviceGroupSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await deviceGroupService.create(tenant_id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error creating device group: ${error.message}`);
    res.status(500).json({ message: "Error creating device group" });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const result = updateDeviceGroupSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await deviceGroupService.update(
      id,
      tenant_id,
      result.data,
    );
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error updating device group: ${error.message}`);
    res.status(500).json({ message: "Error updating device group" });
  }
};

export const destory = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const tenant_id = req.user?.tenant_id;
    if (!tenant_id) return res.status(401).json({ message: "Unauthorized" });

    const response = await deviceGroupService.destory(id, tenant_id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error deleting device group: ${error.message}`);
    res.status(500).json({ message: "Error deleting device group" });
  }
};

export const addMember = async (req: Request, res: Response) => {
  try {
    const group_id = req.params.id as string;
    const result = addDeviceToGroupSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await deviceGroupService.addMember(group_id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error adding device to group: ${error.message}`);
    res.status(500).json({ message: "Error adding device to group" });
  }
};

export const addMembers = async (req: Request, res: Response) => {
  try {
    const group_id = req.params.id as string;
    const result = addDevicesToGroupSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const response = await deviceGroupService.addMembers(group_id, result.data);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error adding devices to group: ${error.message}`);
    res.status(500).json({ message: "Error adding devices to group" });
  }
};

export const removeMember = async (req: Request, res: Response) => {
  try {
    const group_id = req.params.id as string;
    const device_id = req.params.device_id as string;

    const response = await deviceGroupService.removeMember(group_id, device_id);
    return res.json(response);
  } catch (error: any) {
    logger.error(`Error removing device from group: ${error.message}`);
    res.status(500).json({ message: "Error removing device from group" });
  }
};

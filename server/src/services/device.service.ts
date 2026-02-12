import {
  createDevice,
  deleteDevice,
  getDeviceById,
  getDevices,
  updateDevice,
} from "@repositories/device.repository";
import { deviceRequest } from "@schemas/device.schema";
import { logger } from "@utils/logger";
import { Request } from "express";

export const index = async (req: Request) => {
  try {
    const page = Number(req.query.page ?? 1);
    const pageSize = Number(req.query.limit ?? 10);
    const offset = (page - 1) * pageSize;
    const response = await getDevices(pageSize, offset, req.user?.tenant_id);
    return response;
  } catch (error: any) {
    logger.error(`Error fetching devices list: ${error.message}`);
    throw error;
  }
};

export const single = async (id: string, tenant_id: string) => {
  try {
    const response = await getDeviceById(id, tenant_id);
    return response;
  } catch (error: any) {
    logger.error(`Error fetching device: ${error.message}`);
    throw error;
  }
};

export const create = async (data: deviceRequest, tenant_id: string) => {
  try {
    logger.info(`Creation of device started`);
    const result = await createDevice({
      tenant_id: tenant_id,
      name: data.name,
      location: data.location,
    });
    return result;
  } catch (error: any) {
    logger.error(`Error creating device: ${error.message}`);
    throw error;
  }
};

export const edit = async (
  id: string,
  tenant_id: string,
  data: deviceRequest,
) => {
  try {
    logger.info(`Editing of device started`);
    const response = await updateDevice(id, tenant_id, data);
    return response;
  } catch (error: any) {
    logger.error(`Error editing device: ${error.message}`);
    throw error;
  }
};

export const destory = async (id: string, tenant_id: string) => {
  try {
    const response = await deleteDevice(id, tenant_id);
    return response;
  } catch (error: any) {
    logger.error(`Error fetching device: ${error.message}`);
    throw error;
  }
};

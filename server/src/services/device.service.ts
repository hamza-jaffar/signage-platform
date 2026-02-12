import { createDevice, getDevices } from "@repositories/device.repository";
import { createDeviceRequest } from "@schemas/device.schema";
import { logger } from "@utils/logger";
import { Request } from "express";

export const index = async (req: Request) => {
  try {
    const page = Number(req.query.page ?? 1);
    const pageSize = Number(req.query.limit ?? 10);

    const offset = (page - 1) * pageSize;

    const response = await getDevices(pageSize, offset, req.user?.tenant_id);

    console.log(response);

    return response;
  } catch (error: any) {
    logger.error(`Error fetching devices list: ${error.message}`);
    throw error;
  }
};

export const create = async (data: createDeviceRequest, tenant_id: string) => {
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

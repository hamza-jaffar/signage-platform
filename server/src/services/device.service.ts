import { createDevice } from "@repositories/device.repository";
import { createDeviceRequest } from "@schemas/device.schema";
import { logger } from "@utils/logger";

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

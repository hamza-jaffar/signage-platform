import {
  createDevice,
  deleteDevice,
  storePairingCode,
  getDeviceById,
  getDevices,
  updateDevice,
  findDeviceByPairingCode,
  storeTokenOfDevice,
} from "./device.repository";
import { deviceRequest } from "./device.validation";
import {
  createHmac,
  createPairingCode,
  createToken,
} from "@shared/utils/heplers";
import { logger } from "@core/config/logger";
import { Request } from "express";
import * as RedisDeviceTokenService from "@core/providers/redis/device-token.service";

export const index = async (req: Request) => {
  try {
    const page = Number(req.query.page ?? 1);
    const pageSize = Number(req.query.limit ?? 10);
    const offset = (page - 1) * pageSize;
    const search = (req.query.search as string) ?? "";

    const sortKey = (req.query.sort_key as string) ?? "created_at";
    const sortOrder =
      (req.query.sort_order as string) === "desc" ? "desc" : "asc";

    const response = await getDevices(
      pageSize,
      offset,
      req.user?.tenant_id,
      sortKey,
      sortOrder,
      search,
    );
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

export const generatePairingCode = async (
  id: string,
  tenant_id: string,
  expire_at: Date | undefined | null,
) => {
  try {
    const code = createPairingCode();
    const hashedPairingKey = createHmac(code, process.env.PAIRING_SECRET!);

    const result = await storePairingCode(
      id,
      tenant_id,
      hashedPairingKey,
      expire_at,
    );

    return {
      code: code,
      result: result,
    };
  } catch (error: any) {
    logger.error(`Error generate pairing key for device: ${error.message}`);
    throw error;
  }
};

export const verifyPairingCode = async (code: string) => {
  try {
    const device = await findDeviceByPairingCode(
      createHmac(code, process.env.PAIRING_SECRET!),
    );

    if (!device) {
      return {
        status: false,
        message: "Invalid pairing code. Please check and try again.",
      };
    }

    if (
      device.pairing_expires_at &&
      device.pairing_expires_at.getTime() < Date.now()
    ) {
      return {
        status: false,
        message:
          "Code is Expired!, Please generate the new code to link this device.",
      };
    }
    const expireAt = device.pairing_expires_at ?? null;
    const rawToken = createToken(expireAt);
    const signature = createHmac(rawToken, process.env.TOKEN_SECRET!);
    const signedToken = `${rawToken}.${signature}`;

    const redisResult =
      await RedisDeviceTokenService.storeDeviceToken(signedToken);

    if (!redisResult) {
      throw new Error("Please try again later");
    }

    const result = await storeTokenOfDevice(
      device.id,
      device.tenant_id,
      signedToken,
    );

    return {
      status: true,
      data: [
        {
          token: signedToken,
          device: result,
        },
      ],
    };
  } catch (error: any) {
    logger.error(`Error fetching device by pairing code: ${error.message}`);
    throw error;
  }
};

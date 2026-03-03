import { logger } from "../../config/logger";
import { DEVICE_ACTIVE_PREFIX } from "./contant";
import redis from "../../config/redis";

export const storeActiveDevice = async (token: string) => {
  try {
    const key = `${DEVICE_ACTIVE_PREFIX}:${token}`;
    await redis.set(key, "online");
  } catch (error) {
    logger.error(`Fail to store device token in Redis: ${error}`);
    throw error;
  }
};

export const removeActiveDevice = async (token: string) => {
  try {
    const key = `${DEVICE_ACTIVE_PREFIX}:${token}`;
    await redis.del(key);
  } catch (error) {
    logger.error(`Fail to remove device token in Redis: ${error}`);
    throw error;
  }
};

export const isDeviceActive = async (token: string) => {
  try {
    const key = `${DEVICE_ACTIVE_PREFIX}:${token}`;
    const storedToken = await redis.get(key);
    return storedToken !== null;
  } catch (error) {
    logger.error(`Error checking device existence in Redis: ${error}`);
    throw error;
  }
};

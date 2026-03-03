import { logger } from "../../config/logger";
import redis from "../../config/redis";
import { convertTimeStampToSecond } from "@shared/utils/heplers";
import { splitDeviceToken } from "@shared/utils/verify-device-token";
import { DEVICE_TOKEN_PREFIX } from "./contant";

export const storeDeviceToken = async (token: string) => {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      logger.warn("Invalid token format");
      return { message: "Unauthorized - Invalid token" };
    }

    const [uuid, timestampStr, signature] = parts;
    const key = `${DEVICE_TOKEN_PREFIX}:${uuid}`;

    const tokenTimestamp = Number(timestampStr);
    if (isNaN(tokenTimestamp)) {
      logger.warn("Invalid timestamp in token");
      return { message: "Unauthorized - Invalid timestamp" };
    }

    let expireInSeconds = convertTimeStampToSecond(tokenTimestamp);

    if (expireInSeconds < 0) {
      logger.warn("Token has already expired");
      return { message: "Unauthorized - Token expired" };
    }

    logger.info(
      `Storing ${token} for device ${uuid} with expiration in ${expireInSeconds} seconds`,
    );

    if (expireInSeconds === 0) {
      await redis.set(key, JSON.stringify(token), "EX", expireInSeconds);
    } else {
      await redis.set(key, JSON.stringify(token));
    }

    return true;
  } catch (error) {
    logger.error(`Fail to store device token in Redis: ${error}`);
    throw error;
  }
};

export const isDeviceTokenExists = async (token: string) => {
  try {
    const { uuid, timestampStr, signature } = splitDeviceToken(token);
    const key = `${DEVICE_TOKEN_PREFIX}:${uuid}`;

    const storedToken = await redis.get(key);
    return storedToken !== null;
  } catch (error) {
    logger.error(`Error checking device existence in Redis: ${error}`);
    throw error;
  }
};

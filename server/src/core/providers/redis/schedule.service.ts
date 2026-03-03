import { logger } from "@core/config/logger";
import redis from "../../config/redis";
import { SCHEDULE_DEVICE_PREFIX } from "./contant";
import * as scheduleRepository from "../../../modules/schedule/schedule.repository";
import * as deviceRepository from "../../../modules/device/device.repository";

export const storeScheduleInRedis = async (
  deviceGroupId: string,
  scheduleId?: string,
) => {
  try {
    const devices = await deviceRepository.getDevicesByGroupId(deviceGroupId);

    let scheduleDataForRedis: any = null;
    if (scheduleId) {
      scheduleDataForRedis =
        await scheduleRepository.getScheduleDetailsById(scheduleId);
    }

    for (const device of devices) {
      const key = `${SCHEDULE_DEVICE_PREFIX}:${device.id}`;

      // Use specific schedule data if provided, otherwise fetch the active one for this device
      const dataToStore = scheduleId
        ? scheduleDataForRedis
        : await scheduleRepository.getScheduleByDeviceId(device.id);

      if (dataToStore && dataToStore.length > 0) {
        logger.info(
          `Storing schedule in Redis for device ${device.id}: ${JSON.stringify(dataToStore)}`,
        );
        await redis.set(key, JSON.stringify(dataToStore));
      } else {
        await redis.del(key);
      }
    }
  } catch (err) {
    logger.error(`Error storing schedule in redis ${err}`);
    throw err;
  }
};

export const getScheduleFromRedis = async (deviceId: string) => {
  try {
    const key = `${SCHEDULE_DEVICE_PREFIX}:${deviceId}`;
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (err) {
    logger.error(`Error getting schedule from redis ${err}`);
    throw err;
  }
};

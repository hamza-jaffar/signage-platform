import cron from "node-cron";
import { logger } from "@core/config/logger";
import { getSchedulesStartingNow } from "@modules/schedule/schedule.repository";
import { storeScheduleInRedis } from "./redis/schedule.service";
import { getDevicesByGroupId } from "@modules/device/device.repository";
import { broadcastScheduleToDevice } from "./websocket/handlers/device";
import { getScheduleFromRedis } from "./redis/schedule.service";

export const initBroadcastingCron = () => {
  // Run every minute
  cron.schedule("* * * * *", async () => {
    try {
      const startingSchedules = await getSchedulesStartingNow();

      if (startingSchedules.length === 0) return;

      logger.info(
        `Found ${startingSchedules.length} schedules starting now. Broadcasting...`,
      );

      for (const schedule of startingSchedules) {
        // 1. Update Redis for all devices in the group
        await storeScheduleInRedis(schedule.device_group_id, schedule.id);

        // 2. Broadcast to all active devices in the group via WebSocket
        const devices = await getDevicesByGroupId(schedule.device_group_id);
        const scheduleData = await getScheduleFromRedis(devices[0]?.id); // Fetch the transformed data from Redis

        if (!scheduleData) continue;

        for (const device of devices) {
          if (device.device_token) {
            broadcastScheduleToDevice(device.device_token, scheduleData);
          }
        }
      }
    } catch (error) {
      logger.error(`Error in broadcasting cron: ${error}`);
    }
  });

  logger.info("Broadcasting cron initialized (every minute)");
};

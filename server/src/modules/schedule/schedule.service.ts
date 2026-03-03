import * as scheduleRepository from "./schedule.repository";
import { createScheduleSchemaType } from "@modules/playlist/playlist.validation";
import { logger } from "@core/config/logger";
import * as redisScheduleService from "@core/providers/redis/schedule.service";

export const index = async (tenant_id: string) => {
  try {
    return await scheduleRepository.getSchedules(tenant_id);
  } catch (error: any) {
    logger.error(`Error fetching schedules: ${error.message}`);
    throw error;
  }
};

export const show = async (id: string, tenant_id: string) => {
  try {
    return await scheduleRepository.getScheduleById(id, tenant_id);
  } catch (error: any) {
    logger.error(`Error fetching schedule: ${error.message}`);
    throw error;
  }
};

export const store = async (
  tenant_id: string,
  data: createScheduleSchemaType,
) => {
  try {
    const result = await scheduleRepository.createSchedule(tenant_id, data);
    if (result) {
      await redisScheduleService.storeScheduleInRedis(
        data.device_group_id,
        result.id,
      );
    }
    return result;
  } catch (error: any) {
    logger.error(`Error creating schedule: ${error.message}`);
    throw error;
  }
};

export const update = async (
  id: string,
  tenant_id: string,
  data: Partial<createScheduleSchemaType>,
) => {
  try {
    const result = await scheduleRepository.updateSchedule(id, tenant_id, data);
    if (result && result.device_group_id) {
      await redisScheduleService.storeScheduleInRedis(
        result.device_group_id,
        result.id,
      );
    }
    return result;
  } catch (error: any) {
    logger.error(`Error updating schedule: ${error.message}`);
    throw error;
  }
};

export const destroy = async (id: string, tenant_id: string) => {
  try {
    return await scheduleRepository.deleteSchedule(id, tenant_id);
  } catch (error: any) {
    logger.error(`Error deleting schedule: ${error.message}`);
    throw error;
  }
};

export const getScheduleByDeviceToken = async (deviceToken: string) => {
  try {
    return await scheduleRepository.getScheduleByDeviceToken(deviceToken);
  } catch (error: any) {
    logger.error(`Error fetching schedule by deviceToken: ${error.message}`);
    throw error;
  }
};

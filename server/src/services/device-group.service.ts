import * as deviceGroupRepository from "@repositories/device-group.repository";
import {
  addDeviceToGroupSchemaType,
  addDevicesToGroupSchemaType,
  createDeviceGroupSchemaType,
  updateDeviceGroupSchemaType,
} from "@schemas/device-group.schema";
import { logger } from "@config/logger";

export const index = async (tenant_id: string) => {
  try {
    return await deviceGroupRepository.getDeviceGroups(tenant_id);
  } catch (error: any) {
    logger.error(`Error fetching device groups: ${error.message}`);
    throw error;
  }
};

export const single = async (id: string, tenant_id: string) => {
  try {
    const group = await deviceGroupRepository.getDeviceGroupById(id, tenant_id);
    if (!group) return null;

    const members = await deviceGroupRepository.getGroupMembers(id);
    return { ...group, members };
  } catch (error: any) {
    logger.error(`Error fetching device group: ${error.message}`);
    throw error;
  }
};

export const create = async (
  tenant_id: string,
  data: createDeviceGroupSchemaType,
) => {
  try {
    return await deviceGroupRepository.createDeviceGroup(tenant_id, data);
  } catch (error: any) {
    logger.error(`Error creating device group: ${error.message}`);
    throw error;
  }
};

export const update = async (
  id: string,
  tenant_id: string,
  data: updateDeviceGroupSchemaType,
) => {
  try {
    return await deviceGroupRepository.updateDeviceGroup(id, tenant_id, data);
  } catch (error: any) {
    logger.error(`Error updating device group: ${error.message}`);
    throw error;
  }
};

export const destory = async (id: string, tenant_id: string) => {
  try {
    return await deviceGroupRepository.deleteDeviceGroup(id, tenant_id);
  } catch (error: any) {
    logger.error(`Error deleting device group: ${error.message}`);
    throw error;
  }
};

export const addMember = async (
  group_id: string,
  data: addDeviceToGroupSchemaType,
) => {
  try {
    return await deviceGroupRepository.addDeviceToGroup(
      group_id,
      data.device_id,
    );
  } catch (error: any) {
    logger.error(`Error adding device to group: ${error.message}`);
    throw error;
  }
};

export const addMembers = async (
  group_id: string,
  data: addDevicesToGroupSchemaType,
) => {
  try {
    return await deviceGroupRepository.addDevicesToGroup(
      group_id,
      data.device_ids,
    );
  } catch (error: any) {
    logger.error(`Error adding devices to group: ${error.message}`);
    throw error;
  }
};

export const removeMember = async (group_id: string, device_id: string) => {
  try {
    return await deviceGroupRepository.removeDeviceFromGroup(
      group_id,
      device_id,
    );
  } catch (error: any) {
    logger.error(`Error removing device from group: ${error.message}`);
    throw error;
  }
};

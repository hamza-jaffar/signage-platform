export interface DeviceGroup {
  id: string;
  name: string;
  tenant_id: string;
  created_at: string;
  updated_at: string;
  total_devices: number;
  online_devices: number;
  offline_devices: number;
}

export interface CreateDeviceGroupRequest {
  name: string;
}

export interface UpdateDeviceGroupRequest {
  name: string;
}

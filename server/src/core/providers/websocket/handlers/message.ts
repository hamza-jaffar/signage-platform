import { ClientWebSocket } from "../types";
import { updateDeviceStatus } from "@modules/device/device.repository";
import { DEVICE_PREFIX } from "../../redis/contant";
import { storeActiveDevice } from "../../redis/active-device.service";
import {
  broadcastCurrentMediaToDashboard,
  broadcastDeviceGroupUpdate,
  broadcastDeviceStatusToDashboard,
} from "./dashboard";
import { handleDeviceReload } from "./device";
import { getDeviceGroups } from "@modules/device-group/device-group.repository";

export const handleMessage = (ws: ClientWebSocket, message: string) => {
  try {
    const data = JSON.parse(message);

    if (ws.type === "dashboard" && data.type === "device.reload") {
      handleDeviceReload(data.payload.deviceToken);
    }

    if (data.type === `${DEVICE_PREFIX}.current-media`) {
      broadcastCurrentMediaToDashboard({
        type: "DEVICE_CURRENT_MEDIA",
        payload: data.payload,
      });
    }
  } catch (error) {
    console.error("Invalid JSON received:", message);
  }
};

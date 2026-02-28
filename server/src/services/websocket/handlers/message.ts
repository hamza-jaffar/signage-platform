import { ClientWebSocket } from "../types";
import { updateDeviceStatus } from "@repositories/device.repository";
import { DEVICE_PREFIX } from "@services/redis/contant";
import { storeActiveDevice } from "@services/redis/active-device.service";
import {
  broadcastCurrentMediaToDashboard,
  broadcastDeviceStatusToDashboard,
} from "./dashboard";
import { handleDeviceReload } from "./device";

export const handleMessage = (ws: ClientWebSocket, message: string) => {
  try {
    const data = JSON.parse(message);

    if (data.type === `${DEVICE_PREFIX}.register`) {
      if (ws.token) {
        storeActiveDevice(ws.token);
        updateDeviceStatus(ws.token, "active").catch((err) =>
          console.error("Error setting active status:", err),
        );
        broadcastDeviceStatusToDashboard({
          type: "DEVICE_STATUS_UPDATE",
          payload: { deviceToken: ws.token, status: "active" },
        });
      }
    }

    if (ws.type === "dashboard" && data.type === "device.reload") {
      handleDeviceReload(data.payload.deviceToken);
    }

    if (data.type === `${DEVICE_PREFIX}.current-media`) {
      console.log("data.payload => ", data.payload);
      broadcastCurrentMediaToDashboard({
        type: "CURRENT_MEDIA_UPDATE",
        payload: data.payload,
      });
    }
  } catch (error) {
    console.error("Invalid JSON received:", message);
  }
};

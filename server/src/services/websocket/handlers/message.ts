import { ClientWebSocket } from "../types";
import { updateDeviceStatus } from "@repositories/device.repository";
import { DEVICE_PREFIX } from "@services/redis/contant";
import { storeActiveDevice } from "@services/redis/active-device.service";
import { broadcastDeviceStatusToDashboard } from "./dashboard";

export const handleMessage = (ws: ClientWebSocket, message: string) => {
  console.log(`Received message => ${message}`);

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
  } catch (error) {
    console.error("Invalid JSON received:", message);
  }
};

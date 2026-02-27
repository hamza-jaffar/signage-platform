import { ClientWebSocket } from "../types";
import { devices } from "../store";
import { updateDeviceStatus } from "@repositories/device.repository";

const DEVICE_PREFIX = "device";

export const handleMessage = (ws: ClientWebSocket, message: string) => {
  console.log(`Received message => ${message}`);

  try {
    const data = JSON.parse(message);

    if (data.type === `${DEVICE_PREFIX}.register`) {
      if (ws.token) {
        devices.set(ws.token, ws);
        updateDeviceStatus(ws.token, "active").catch((err) =>
          console.error("Error setting active status:", err),
        );
      }
    }
  } catch (error) {
    console.error("Invalid JSON received:", message);
  }
};

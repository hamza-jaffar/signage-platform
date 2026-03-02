import { WebSocketServer } from "ws";
import { ClientWebSocket } from "../types";
import { updateDeviceStatus } from "@modules/device/device.repository";
import { removeActiveDevice } from "../../redis/active-device.service";
import {
  broadcastDeviceGroupUpdate,
  broadcastDeviceStatusToDashboard,
} from "./dashboard";
import { getDeviceGroups } from "@modules/device-group/device-group.repository";

export const setupHeartbeat = (wss: WebSocketServer) => {
  const interval = setInterval(() => {
    wss.clients.forEach((client) => {
      const ws = client as ClientWebSocket;
      if (ws.isAlive === false) {
        if (ws.token) {
          console.log(`Heartbeat missed. Marking device ${ws.token} offline.`);
          updateDeviceStatus(ws.token, "offline")
            .then(async (device) => {
              if (device?.tenant_id) {
                const groups = await getDeviceGroups(device.tenant_id);
                broadcastDeviceGroupUpdate({
                  type: "DEVICE_GROUP_UPDATE",
                  payload: groups,
                });
              }
            })
            .catch(console.error);

          removeActiveDevice(ws.token);
          broadcastDeviceStatusToDashboard({
            type: "DEVICE_STATUS_UPDATE",
            payload: { deviceToken: ws.token, status: "offline" },
          });
        }
        return ws.terminate();
      }
      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  wss.on("close", () => {
    clearInterval(interval);
  });

  return interval;
};

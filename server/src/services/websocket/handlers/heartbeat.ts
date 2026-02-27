import { WebSocketServer } from "ws";
import { ClientWebSocket } from "../types";
import { updateDeviceStatus } from "@repositories/device.repository";
import { removeActiveDevice } from "@services/redis/active-device.service";

export const setupHeartbeat = (wss: WebSocketServer) => {
  const interval = setInterval(() => {
    wss.clients.forEach((client) => {
      const ws = client as ClientWebSocket;
      if (ws.isAlive === false) {
        if (ws.token) {
          console.log(`Heartbeat missed. Marking device ${ws.token} offline.`);
          updateDeviceStatus(ws.token, "offline").catch(console.error);
          removeActiveDevice(ws.token);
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

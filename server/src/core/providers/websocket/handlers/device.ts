import { getWss } from "../websocket.service";
import { ClientWebSocket } from "../types";
import { DEVICE_PREFIX } from "../../redis/contant";

export const handleDeviceReload = (deviceToken: string) => {
  const wss = getWss();
  if (!wss) return;

  wss.clients.forEach((client) => {
    const wsClient = client as ClientWebSocket;
    if (
      wsClient.readyState === WebSocket.OPEN &&
      wsClient.token === deviceToken
    ) {
      wsClient.send(
        JSON.stringify({
          type: `${DEVICE_PREFIX}.reload`,
          payload: {
            deviceToken,
          },
        }),
      );
    }
  });
};

export const broadcastScheduleToDevice = (
  deviceToken: string,
  scheduleData: any,
) => {
  const wss = getWss();
  if (!wss) return;

  wss.clients.forEach((client) => {
    const wsClient = client as ClientWebSocket;
    if (
      wsClient.readyState === WebSocket.OPEN &&
      wsClient.token === deviceToken
    ) {
      wsClient.send(
        JSON.stringify({
          type: `${DEVICE_PREFIX}.schedule-update`,
          payload: scheduleData,
        }),
      );
    }
  });
};

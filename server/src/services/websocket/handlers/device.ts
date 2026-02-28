import { getWss } from "@services/websocket.service";
import { ClientWebSocket } from "../types";
import { DEVICE_PREFIX } from "@services/redis/contant";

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

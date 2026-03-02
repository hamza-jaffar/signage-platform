import { WebSocket } from "ws";
import { getWss } from "../websocket.service";
import { ClientWebSocket } from "../types";

export const broadcastDeviceStatusToDashboard = (payload: any) => {
  const wss = getWss();
  if (!wss) return;

  wss.clients.forEach((client) => {
    const wsClient = client as ClientWebSocket;
    if (
      wsClient.readyState === WebSocket.OPEN &&
      wsClient.type === "dashboard"
    ) {
      wsClient.send(JSON.stringify(payload));
    }
  });
};

export const broadcastCurrentMediaToDashboard = (payload: any) => {
  const wss = getWss();
  if (!wss) return;

  wss.clients.forEach((client) => {
    const wsClient = client as ClientWebSocket;
    if (
      wsClient.readyState === WebSocket.OPEN &&
      wsClient.type === "dashboard"
    ) {
      wsClient.send(JSON.stringify(payload));
    }
  });
};

export const broadcastDeviceGroupUpdate = (payload: any) => {
  const wss = getWss();
  if (!wss) return;

  wss.clients.forEach((client) => {
    const wsClient = client as ClientWebSocket;
    if (
      wsClient.readyState === WebSocket.OPEN &&
      wsClient.type === "dashboard"
    ) {
      wsClient.send(JSON.stringify(payload));
    }
  });
};

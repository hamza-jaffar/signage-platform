import { getWss } from "../websocket.service";
import { ClientWebSocket } from "../types";
import { DEVICE_PREFIX } from "../../redis/contant";
import {
  getDevicesByGroupId,
  getDevices,
} from "@modules/device/device.repository";

export const broadcastAlert = async (
  tenantId: string,
  alertData: any,
  groupId?: string,
) => {
  const wss = getWss();
  if (!wss) return;

  let devicesToPulse: { device_token: string | null }[] = [];

  if (groupId) {
    // Strictly target only devices in this group
    devicesToPulse = await getDevicesByGroupId(groupId);
  } else {
    // Broadcast to ALL devices in the tenant
    const { devicesList } = await getDevices(
      1000,
      0,
      tenantId,
      "id",
      "asc",
      "",
    );
    devicesToPulse = devicesList;
  }

  const tokens = new Set(
    devicesToPulse.map((d) => d.device_token).filter(Boolean),
  );

  wss.clients.forEach((client) => {
    const wsClient = client as ClientWebSocket;
    if (
      wsClient.readyState === WebSocket.OPEN &&
      tokens.has(wsClient.token || "")
    ) {
      wsClient.send(
        JSON.stringify({
          type: `${DEVICE_PREFIX}.emergency-alert`,
          payload: {
            ...alertData,
            isGlobal: !groupId, // Flag to indicate if it's a global alert
          },
        }),
      );
    }
  });
};

export const broadcastAlertClear = async (
  tenantId: string,
  groupId?: string,
) => {
  const wss = getWss();
  if (!wss) return;

  let devicesToPulse: { device_token: string | null }[] = [];

  if (groupId) {
    devicesToPulse = await getDevicesByGroupId(groupId);
  } else {
    const { devicesList } = await getDevices(
      1000,
      0,
      tenantId,
      "id",
      "asc",
      "",
    );
    devicesToPulse = devicesList;
  }

  const tokens = new Set(
    devicesToPulse.map((d) => d.device_token).filter(Boolean),
  );

  wss.clients.forEach((client) => {
    const wsClient = client as ClientWebSocket;
    if (
      wsClient.readyState === WebSocket.OPEN &&
      tokens.has(wsClient.token || "")
    ) {
      wsClient.send(
        JSON.stringify({
          type: `${DEVICE_PREFIX}.emergency-alert-clear`,
          payload: { tenantId, groupId },
        }),
      );
    }
  });
};

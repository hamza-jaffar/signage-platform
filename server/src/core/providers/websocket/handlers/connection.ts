import { IncomingMessage } from "http";
import url from "url";
import { ClientWebSocket } from "../types";
import { verifyDeviceToken } from "@shared/utils/verify-device-token";
import { updateDeviceStatus } from "@modules/device/device.repository";
import { handleMessage } from "./message";
import {
  removeActiveDevice,
  storeActiveDevice,
} from "../../redis/active-device.service";
import {
  broadcastDeviceGroupUpdate,
  broadcastDeviceStatusToDashboard,
} from "./dashboard";
import { getDeviceGroups } from "@modules/device-group/device-group.repository";

export const handleConnection = async (
  ws: ClientWebSocket,
  req: IncomingMessage,
) => {
  console.log("Client connected");
  ws.isAlive = true;
  ws.on("pong", () => {
    ws.isAlive = true;
  });

  const parsedUrl = url.parse(req.url || "", true);
  const token = parsedUrl.query.token as string;
  const type = (parsedUrl.query.type as "player" | "dashboard") ?? "player";

  if (type !== "player" && type !== "dashboard") {
    ws.close(1008, "Invalid type");
    return;
  }

  if (type === "player") {
    if (!token) {
      ws.close(1008, "Token required");
      return;
    }

    const result = await verifyDeviceToken(token);

    if (result) {
      ws.close(1008, result.message);
      return;
    }
  }

  ws.type = type;
  ws.token = token;

  if (type === "player" && token) {
    storeActiveDevice(token);
    updateDeviceStatus(token, "online")
      .then(async (device) => {
        if (device?.tenant_id) {
          const groups = await getDeviceGroups(device.tenant_id);
          broadcastDeviceGroupUpdate({
            type: "DEVICE_GROUP_UPDATE",
            payload: groups,
          });
        }
      })
      .catch((err) => console.error("Error setting online status:", err));

    broadcastDeviceStatusToDashboard({
      type: "DEVICE_STATUS_UPDATE",
      payload: { deviceToken: token, status: "online" },
    });
  }

  ws.on("message", (message: string) => handleMessage(ws, message));

  ws.on("close", () => {
    console.log("Client disconnected");
    if (ws.token && ws.type === "player") {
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
        .catch((err) => console.error("Error setting offline status:", err));

      removeActiveDevice(ws.token);
      broadcastDeviceStatusToDashboard({
        type: "DEVICE_STATUS_UPDATE",
        payload: { deviceToken: ws.token, status: "offline" },
      });
    }
  });

  ws.send("Hello! Message from server!!");
};

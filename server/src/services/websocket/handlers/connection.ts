import { IncomingMessage } from "http";
import url from "url";
import { ClientWebSocket } from "../types";
import { verifyDeviceToken } from "@utils/verify-device-token";
import { updateDeviceStatus } from "@repositories/device.repository";
import { handleMessage } from "./message";
import { removeActiveDevice } from "@services/redis/active-device.service";

export const handleConnection = (ws: ClientWebSocket, req: IncomingMessage) => {
  console.log("Client connected");
  ws.isAlive = true;
  ws.on("pong", () => {
    ws.isAlive = true;
  });

  const parsedUrl = url.parse(req.url || "", true);
  const token = parsedUrl.query.token as string;

  if (!token) {
    ws.close(1008, "Token required");
    return;
  }

  const result = verifyDeviceToken(token);

  if (result) {
    ws.close(1008, result.message);
    return;
  }

  ws.token = token;

  ws.on("message", (message: string) => handleMessage(ws, message));

  ws.on("close", () => {
    console.log("Client disconnected");
    if (ws.token) {
      updateDeviceStatus(ws.token, "offline").catch((err) =>
        console.error("Error setting offline status:", err),
      );
      removeActiveDevice(ws.token);
    }
  });

  ws.send("Hello! Message from server!!");
};

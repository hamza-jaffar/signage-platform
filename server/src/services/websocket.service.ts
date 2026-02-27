import { IncomingMessage, Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import url from "url";
import { verifyDeviceToken } from "@utils/verify-device-token";

const devices = new Map();

const DEVICE_PREFIX = "device";

export const setupWebSocket = (server: Server) => {
  const wss = new WebSocketServer({ server });

  wss.on("connection", (ws: WebSocket, req: IncomingMessage) => {
    console.log("Client connected");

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

    ws.on("message", (message: string) => {
      console.log(`Received message => ${message}`);

      const data = JSON.parse(message);

      if (data.type === `${DEVICE_PREFIX}.register`) {
        devices.set(token, ws);
        console.log(`Device ${token} registered`);
      }

      if (data.type === `${DEVICE_PREFIX}.heartbeat`) {
        console.log(`Heartbeat from ${token}`);
      }
    });

    ws.on("close", () => {
      console.log("Client disconnected");
    });

    ws.send("Hello! Message from server!!");
  });

  return wss;
};

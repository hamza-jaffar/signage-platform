import { IncomingMessage, Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import url from "url";
import { verifyDeviceToken } from "@utils/verify-device-token";
import { updateDeviceStatus } from "@repositories/device.repository";

const devices = new Map();

const DEVICE_PREFIX = "device";

export const setupWebSocket = (server: Server) => {
  const wss = new WebSocketServer({ server });

  const interval = setInterval(() => {
    wss.clients.forEach((client) => {
      const ws = client as WebSocket & { isAlive?: boolean; token?: string };
      if (ws.isAlive === false) {
        if (ws.token) {
          console.log(`Heartbeat missed. Marking device ${ws.token} offline.`);
          updateDeviceStatus(ws.token, "offline").catch(console.error);
          devices.delete(ws.token);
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

  wss.on(
    "connection",
    (
      ws: WebSocket & { isAlive?: boolean; token?: string },
      req: IncomingMessage,
    ) => {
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

      ws.on("message", (message: string) => {
        console.log(`Received message => ${message}`);

        try {
          const data = JSON.parse(message);

          if (data.type === `${DEVICE_PREFIX}.register`) {
            devices.set(token, ws);
            updateDeviceStatus(token, "active").catch((err) =>
              console.error("Error setting active status:", err),
            );
          }
        } catch (error) {
          console.error("Invalid JSON received:", message);
        }
      });

      ws.on("close", () => {
        console.log("Client disconnected");
        if (ws.token) {
          updateDeviceStatus(ws.token, "offline").catch((err) =>
            console.error("Error setting offline status:", err),
          );
          devices.delete(ws.token);
        }
      });

      ws.send("Hello! Message from server!!");
    },
  );

  return wss;
};

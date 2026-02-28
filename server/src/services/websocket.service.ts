import { Server } from "http";
import { WebSocketServer } from "ws";
import { setupHeartbeat } from "./websocket/handlers/heartbeat";
import { handleConnection } from "./websocket/handlers/connection";
import { ClientWebSocket } from "./websocket/types";
import { IncomingMessage } from "http";

let wssInstance: WebSocketServer | null = null;

export const setupWebSocket = (server: Server) => {
  const wss = new WebSocketServer({ server });
  wssInstance = wss;

  setupHeartbeat(wss);

  wss.on("connection", (ws: ClientWebSocket, req: IncomingMessage) => {
    handleConnection(ws, req);
  });

  return wss;
};

export const getWss = () => wssInstance;

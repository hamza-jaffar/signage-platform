import { Server, IncomingMessage } from "http";
import { WebSocketServer } from "ws";
import { setupHeartbeat } from "./handlers/heartbeat";
import { handleConnection } from "./handlers/connection";
import { ClientWebSocket } from "./types";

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

import { Server as HttpServer } from "http";
import { Server as HttpsServer } from "https";
import { WebSocketServer } from "ws";
import { setupHeartbeat } from "./handlers/heartbeat";
import { handleConnection } from "./handlers/connection";
import { ClientWebSocket } from "./types";

let wssInstance: WebSocketServer | null = null;

export const setupWebSocket = (server: HttpServer | HttpsServer) => {
  const wss = new WebSocketServer({ server });
  wssInstance = wss;

  setupHeartbeat(wss);

  wss.on("connection", (ws: ClientWebSocket, req) => {
    handleConnection(ws, req);
  });

  return { wss, server };
};

export const getWss = () => wssInstance;

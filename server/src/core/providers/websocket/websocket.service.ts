import { Server } from "http";
import { WebSocketServer } from "ws";
import { setupHeartbeat } from "./handlers/heartbeat";
import { handleConnection } from "./handlers/connection";
import { ClientWebSocket } from "./types";
import fs from "fs";
import https from "https";
import express from "express";

let wssInstance: WebSocketServer | null = null;

export const setupWebSocket = () => {
  const USE_WSS = process.env.USE_WSS === "true"; // env flag

  let server: Server;

  if (USE_WSS) {
    const app = express();
    const PORT = Number(process.env.WSS_PORT || 443);

    // HTTPS server with certs
    server = https.createServer(
      {
        key: fs.readFileSync(process.env.SSL_KEY_PATH!),
        cert: fs.readFileSync(process.env.SSL_CERT_PATH!),
      },
      app
    );

    server.listen(PORT, () => {
      console.log(`WSS server running on port ${PORT}`);
    });
  } else {
    const PORT = Number(process.env.WSS_PORT || 3000);
    server = new Server();
    server.listen(PORT, () => {
      console.log(`WS server running on port ${PORT}`);
    });
  }

  const wss = new WebSocketServer({ server });
  wssInstance = wss;

  setupHeartbeat(wss);

  wss.on("connection", (ws: ClientWebSocket, req) => {
    handleConnection(ws, req);
  });

  return { wss, server };
};

export const getWss = () => wssInstance;
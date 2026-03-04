import "tsconfig-paths/register";
import express from "express";
import dotenv from "dotenv";

dotenv.config();
process.env.TZ = process.env.APP_TIMEZONE || "UTC";

import authRoutes from "@modules/auth/auth.routes";
import rateLimit from "express-rate-limit";
import deviceRoutes from "@modules/device/device.routes";
import cors from "cors";
import mediaRoutes from "@modules/media/media.routes";
import path from "path";
import playlistRoutes from "@modules/playlist/playlist.routes";
import { authMiddleware } from "@core/middlewares/auth.middleware";
import deviceGroupRoutes from "@modules/device-group/device-group.routes";
import scheduleRoutes from "@modules/schedule/schedule.routes";
import screenRoutes from "@modules/screen/screen.routes";
import { screenMiddleware } from "@core/middlewares/screen.middleware";
import http from "http";
import { setupWebSocket } from "@core/providers/websocket/websocket.service";
import dashboardRoutes from "@modules/dashboard/dashboard.routes";
import { initBroadcastingCron } from "@core/providers/broadcast.service";
import alertRoutes from "@modules/emergency-alert/alert.routes";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      process.env.DASHBOARD_URL!,
      process.env.WEB_URL!,
      process.env.PLAYER_URL!,
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
  }),
);

app.use(express.json());

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/", async (req, res) => {
  return res.json("Welcome to the Signage Platform");
});

app.use("/api/auth", authRoutes);
app.use("/api/device", deviceRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/playlist", authMiddleware, playlistRoutes);
app.use("/api/device-group", authMiddleware, deviceGroupRoutes);
app.use("/api/schedule", authMiddleware, scheduleRoutes);
app.use("/api/screen", screenMiddleware, screenRoutes);
app.use("/api/dashboard", authMiddleware, dashboardRoutes);
app.use("/api/alert", authMiddleware, alertRoutes);

import fs from "fs";
import https from "https";

const PORT = process.env.PORT || 5000;
const USE_WSS = process.env.USE_WSS === "true";

let server: http.Server | https.Server;

if (USE_WSS) {
  server = https.createServer(
    {
      key: fs.readFileSync(process.env.SSL_KEY_PATH!),
      cert: fs.readFileSync(process.env.SSL_CERT_PATH!),
    },
    app,
  );
} else {
  server = http.createServer(app);
}

setupWebSocket(server);
initBroadcastingCron();

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} (WSS: ${USE_WSS})`);
});

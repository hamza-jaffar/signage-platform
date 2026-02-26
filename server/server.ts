import "tsconfig-paths/register";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "@routes/auth.routes";
import rateLimit from "express-rate-limit";
import deviceRoutes from "@routes/device.routes";
import cors from "cors";
import mediaRoutes from "@routes/media.routes";
import path from "path";
import playlistRoutes from "@routes/playlist.routes";
import { authMiddleware } from "@middlewares/auth.middleware";
import deviceGroupRoutes from "@routes/device-group.routes";
import scheduleRoutes from "@routes/schedule.routes";
import screenRoutes from "@routes/screen.routes";
import { screenMiddleware } from "@middlewares/screen.middleware";
import http from "http";
import { setupWebSocket } from "@services/websocket.service";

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
    credentials: true, // allow sending cookies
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

app.use("/uploads", express.static(path.join(__dirname, "./uploads")));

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

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

setupWebSocket(server);

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

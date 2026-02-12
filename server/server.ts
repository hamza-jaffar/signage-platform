import "tsconfig-paths/register";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "@routes/auth.routes";
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();

app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
  }),
);

// Middleware for JSON
app.use(express.json());

app.get("/", async (req, res) => {
  return res.json("Welcome to Express + TS App, Well, Well, Well");
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

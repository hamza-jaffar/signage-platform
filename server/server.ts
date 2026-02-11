import "tsconfig-paths/register";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "@routes/auth.routes";

dotenv.config();

const app = express();

// Middleware for JSON
app.use(express.json());

app.get("/", async (req, res) => {
  return res.json("Welcome to Express + TS App, Well, Well, Well");
});

app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

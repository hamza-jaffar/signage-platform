import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.get("/", async (req, res) => {
  return res.json("Welcome to Express + TS App, Well, Well, Well");
});

// Middleware for JSON
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

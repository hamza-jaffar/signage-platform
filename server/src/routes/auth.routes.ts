import { login, profile, register } from "@controllers/auth.controller";
import { authMiddleware } from "@middlewares/auth.middleware";
import { Router } from "express";

const authRoutes = Router();

authRoutes.get("/", async (req, res) => {
  return res.json("Auth File is working.");
});

authRoutes.get("/profile", authMiddleware, profile);
authRoutes.post("/login", login);
authRoutes.post("/signup", register);

export default authRoutes;

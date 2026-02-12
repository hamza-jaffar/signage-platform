import * as authController from "@controllers/auth.controller";
import { authMiddleware } from "@middlewares/auth.middleware";
import { Router } from "express";

const authRoutes = Router();

authRoutes.get("/", async (req, res) => {
  return res.json("Auth Routes File is working.");
});

authRoutes.get("/profile", authMiddleware, authController.profile);
authRoutes.post("/profile/edit", authMiddleware, authController.editProfile);
authRoutes.post("/login", authController.login);
authRoutes.post("/signup", authController.register);

export default authRoutes;

import { login, register } from "@controllers/auth.controller";
import { Router } from "express";

const authRoutes = Router();

authRoutes.get("/", async (req, res) => {
  return res.json("Yep, this is working");
});

authRoutes.post("/login", login);
authRoutes.post("/signup", register);

export default authRoutes;

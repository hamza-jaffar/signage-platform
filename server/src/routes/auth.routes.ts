import { login } from "@controllers/auth.controller";
import { Router } from "express";

const authRoutes = Router();

authRoutes.get("/", async (req, res) => {
  return res.json("Yep, this is working");
});

authRoutes.post("/login", async (req, res) => {
  login(req, res);
});

export default authRoutes;

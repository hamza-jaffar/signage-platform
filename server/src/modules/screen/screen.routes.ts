import { Router } from "express";
import * as screenController from "./screen.controller";

const screenRoutes = Router();

screenRoutes.get("/", (req, res) => {
  return res.json("Screen routes file is working");
});

screenRoutes.get("/get-content", screenController.getContent);
screenRoutes.get("/get-alert", screenController.getAlert);

export default screenRoutes;

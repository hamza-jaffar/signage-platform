import { Router } from "express";
import * as alertController from "./alert.controller";

const alertRoutes = Router();

alertRoutes.post("/", alertController.startAlert);
alertRoutes.delete("/", alertController.stopAlert);
alertRoutes.get("/active", alertController.getActiveAlert);

export default alertRoutes;

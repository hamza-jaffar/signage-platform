import * as scheduleController from "@controllers/schedule.controller";
import { Router } from "express";

const scheduleRoutes = Router();

scheduleRoutes.get("/all", scheduleController.index);
scheduleRoutes.get("/:id", scheduleController.show);
scheduleRoutes.post("/", scheduleController.store);
scheduleRoutes.put("/:id", scheduleController.update);
scheduleRoutes.delete("/:id", scheduleController.destroy);

export default scheduleRoutes;

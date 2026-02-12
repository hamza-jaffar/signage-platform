import * as deviceController from "@controllers/device.controller";
import { Router } from "express";

const deviceRoutes = Router();

deviceRoutes.get("/", async (req, res) => {
  return res.json("Device Route File is working.");
});

deviceRoutes.get("/all", deviceController.index);
deviceRoutes.post("/store", deviceController.create);

export default deviceRoutes;

import * as deviceController from "@controllers/device.controller";
import { Router } from "express";

const deviceRoutes = Router();

deviceRoutes.get("/", async (req, res) => {
  return res.json("Device Route File is working.");
});

deviceRoutes.get("/all", deviceController.index);
deviceRoutes.get("/:id", deviceController.single);
deviceRoutes.post("/store", deviceController.create);
deviceRoutes.put("/edit/:id", deviceController.edit);
deviceRoutes.delete("/delete/:id", deviceController.destory);

export default deviceRoutes;

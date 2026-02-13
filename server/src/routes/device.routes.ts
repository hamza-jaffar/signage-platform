import * as deviceController from "@controllers/device.controller";
import { authMiddleware } from "@middlewares/auth.middleware";
import { Router } from "express";

const deviceRoutes = Router();

deviceRoutes.get("/", async (req, res) => {
  return res.json("Device Route File is working.");
});

// Device Simple CRUD
deviceRoutes.get("/all", authMiddleware, deviceController.index);
deviceRoutes.get("/:id", authMiddleware, deviceController.single);
deviceRoutes.post("/store", authMiddleware, deviceController.create);
deviceRoutes.put("/edit/:id", authMiddleware, deviceController.edit);
deviceRoutes.delete("/delete/:id", authMiddleware, deviceController.destory);

deviceRoutes.post(
  "/generate-paring-code/:id",
  authMiddleware,
  deviceController.generatePairingKey,
);

deviceRoutes.post("/verify-paring-code", deviceController.verifyPairingCode);

export default deviceRoutes;

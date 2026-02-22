import * as deviceGroupController from "@controllers/device-group.controller";
import { authMiddleware } from "@middlewares/auth.middleware";
import { Router } from "express";

const deviceGroupRoutes = Router();

deviceGroupRoutes.get("/all", authMiddleware, deviceGroupController.index);
deviceGroupRoutes.get("/:id", authMiddleware, deviceGroupController.single);
deviceGroupRoutes.post("/create", authMiddleware, deviceGroupController.create);
deviceGroupRoutes.put(
  "/update/:id",
  authMiddleware,
  deviceGroupController.update,
);
deviceGroupRoutes.delete(
  "/delete/:id",
  authMiddleware,
  deviceGroupController.destory,
);

deviceGroupRoutes.post(
  "/:id/add-device",
  authMiddleware,
  deviceGroupController.addMember,
);
deviceGroupRoutes.delete(
  "/:id/remove-device/:device_id",
  authMiddleware,
  deviceGroupController.removeMember,
);

export default deviceGroupRoutes;

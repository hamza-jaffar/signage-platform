import * as deviceGroupController from "@controllers/device-group.controller";
import { authMiddleware } from "@middlewares/auth.middleware";
import { Router } from "express";

const deviceGroupRoutes = Router();

deviceGroupRoutes.get("/", deviceGroupController.index);
deviceGroupRoutes.get("/single/:id", deviceGroupController.single);
deviceGroupRoutes.post("/store", deviceGroupController.create);
deviceGroupRoutes.put("/edit/:id", deviceGroupController.update);
deviceGroupRoutes.delete("/delete/:id", deviceGroupController.destory);

deviceGroupRoutes.post("/add-member/:id", deviceGroupController.addMember);
deviceGroupRoutes.post("/add-members/:id", deviceGroupController.addMembers);
deviceGroupRoutes.delete(
  "/remove-member/:id",
  deviceGroupController.removeMember,
);

export default deviceGroupRoutes;

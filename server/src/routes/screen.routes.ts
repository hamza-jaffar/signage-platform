import { Router } from "express";
import * as screenController from "@controllers/screen.controller";

const screenRoutes = Router();

screenRoutes.get("/", (req, res) => {
  return res.json("Screen routes file is working");
});

screenRoutes.get("/get-content", screenController.getContent);

export default screenRoutes;

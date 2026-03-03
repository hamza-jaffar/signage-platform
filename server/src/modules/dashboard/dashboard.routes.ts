import { Router } from "express";
import * as dashboardController from "./dashboard.controller";

const dashboardRoutes = Router();

dashboardRoutes.get("/", (req, res) => {
  return res.json("Dashboard file is working");
});

dashboardRoutes.get("/stats", dashboardController.getDashboardData);

export default dashboardRoutes;

import { Router } from "express";
import * as playlistController from "@controllers/playlist.controller";

const playlistRoutes = Router();

playlistRoutes.get("/", playlistController.index);
playlistRoutes.get("/single/:id", playlistController.single);
playlistRoutes.post("/store", playlistController.store);
playlistRoutes.put("/edit/:id", playlistController.update);
playlistRoutes.post("/add-member/:id", playlistController.addMedia);
playlistRoutes.delete("/remove-member/:id", playlistController.removeMedia);
playlistRoutes.delete("/delete/:id", playlistController.destroy);

export default playlistRoutes;

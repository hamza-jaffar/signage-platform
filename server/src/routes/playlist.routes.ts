import { Router } from "express";
import * as playlistController from "@controllers/playlist.controller";

const playlistRoutes = Router();

playlistRoutes.get("/", (req, res) => {
  return res.json({ message: "Playlist Route File is working" });
});

playlistRoutes.post("/create", playlistController.store);
playlistRoutes.get("/all", playlistController.index);
playlistRoutes.put("/update/:id", playlistController.update);
playlistRoutes.post("/:id/add-media", playlistController.addMedia);
playlistRoutes.delete("/item/:id", playlistController.removeMedia);
playlistRoutes.delete("/delete/:id", playlistController.destroy);

playlistRoutes.post("/schedule", playlistController.schedule);

export default playlistRoutes;

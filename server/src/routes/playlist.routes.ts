import { Router } from "express";
import * as playlistController from "@controllers/playlist.controller";

const playlistRoutes = Router();

playlistRoutes.get("/", (req, res) => {
  return res.json({ message: "Playlist Route File is working" });
});

playlistRoutes.post("/create", playlistController.store);
playlistRoutes.get("/all", playlistController.index);
playlistRoutes.put("/update", playlistController.update);
playlistRoutes.delete("/delete/:id", playlistController.destroy);

export default playlistRoutes;

import { authMiddleware } from "@core/middlewares/auth.middleware";
import * as mediaController from "./media.controller";
import { Router } from "express";
import multer from "multer";

const mediaRoutes = Router();

// Use memory storage so the file buffer is available for any cloud provider.
// The storage provider (local, S3, R2) handles persisting the file.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 500 * 1024 * 1024, // 500 MB max
  },
});

mediaRoutes.get("/", async (req, res) => {
  return res.json("Media Route File is working.");
});

mediaRoutes.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  mediaController.upload,
);

mediaRoutes.get("/get-media", authMiddleware, mediaController.get);

mediaRoutes.delete("/:id", authMiddleware, mediaController.remove);

export default mediaRoutes;

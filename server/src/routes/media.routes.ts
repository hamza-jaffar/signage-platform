import { authMiddleware } from "@middlewares/auth.middleware";
import * as mediaController from "@controllers/media.controller";
import { Router } from "express";
import multer from "multer";
import path from "path";

const mediaRoutes = Router();

const storage = multer.diskStorage({
  destination: function (_, __, cb) {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: function (_, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

mediaRoutes.get("/", async (req, res) => {
  return res.json("Media Route File is working.");
});

const upload = multer({ storage });

mediaRoutes.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  mediaController.upload,
);

mediaRoutes.get("/get-media", authMiddleware, mediaController.get);

export default mediaRoutes;

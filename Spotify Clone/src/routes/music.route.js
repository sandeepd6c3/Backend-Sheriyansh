const express = require("express");
const musicController = require("../controllers/music.controllers");
const multer = require("multer");
const authMiddleware = require("../middlewares/auth.middlewares");

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

router.post(
  "/upload",
  authMiddleware.authArtist,
  upload.single("file"),
  musicController.createMusic,
);
router.post("/album", authMiddleware.authArtist, musicController.createAlbum);
router.get("/album/:id", musicController.getAlbumById);
router.get("/", authMiddleware.authUser, musicController.getAllMusics);

module.exports = router;

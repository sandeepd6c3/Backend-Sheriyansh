const jwt = require("jsonwebtoken");
const musicModel = require("../models/music.model");
const { uploadFile } = require("../services/storage.service");
const albumModel = require("../models/album.model");

async function createMusic(req, res) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized !",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist") {
      return res.status(403).json({
        message: "You are not authorized to create music !",
      });
    }

    const { title } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        message: "Music file is required !",
      });
    }

    const result = await uploadFile(file.buffer.toString("base64"));

    const music = new musicModel({
      uri: result.url,
      title,
      artist: decoded.id,
    });

    await music.save();

    return res.status(201).json({
      message: "Music created successfully !",
      music: {
        id: music._id,
        uri: music.uri,
        title: music.title,
        artist: music.artist,
      },
    });
  } catch (error) {
    console.log(error);

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        message: "Unauthorized !",
      });
    }

    return res.status(500).json({
      message: "Failed to create music",
    });
  }
}

async function createAlbum(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized !",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "artist") {
      return res.status(403).json({
        message: "You are not authorized to create album !",
      });
    }

    const { title, musics } = req.body;
    const album = await albumModel.create({
      title,
      musics: musics || [],
      artist: req.user.id,
    });

    return res.status(201).json({
      message: "Album created successfully !",
      album: {
        id: album._id,
        title: album.title,
        musics: album.musics,
        artist: album.artist,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to create album",
    });
  }
}

async function getAllMusics(req, res) {
  try {
    const musics = await musicModel.find().populate("artist", "name");
    return res.status(200).json({
      message: "Musics fetched successfully !",
      musics,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to fetch musics",
    });
  }
}

async function getAlbumById(req, res) {
  const { id } = req.params;

  try {
    const album = await albumModel
      .findById(id)("title artist")
      .select.populate("musics")
      .populate("artist", "name");
    return res.status(200).json({
      message: "Album fetched successfully !",
      album,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to fetch album",
    });
  }
}

module.exports = {
  createMusic,
  createAlbum,
  getAlbumById,
  getAllMusics,
};

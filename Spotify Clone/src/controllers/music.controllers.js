const jwt = require("jsonwebtoken");
const musicModel = require("../models/music.model");
const { uploadFile } = require("../services/storage.service");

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

module.exports = {
  createMusic,
};

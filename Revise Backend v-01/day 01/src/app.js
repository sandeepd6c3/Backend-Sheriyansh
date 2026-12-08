// Create the server

const express = require("express");
const noteModel = require("./models/note.model");

const app = express();

// Middleware
app.use(express.json());

const notes = [];

app.post("/notes", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(200).json({
    message: "Note created Successfully !",
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();

  res.status(200).json({
    message: "Notes fetch successfully",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;

  await noteModel.findOneAndDelete({
    _id: id,
  });

  res.status(200).json({
    message: "Deleted Successfully !",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;

  await noteModel.findOneAndUpdate(
    {
      _id: id,
    },
    {
      title,
      description,
    },
  );

  res.status(200).json({
    message: "Updated Successfully !",
  });
});

module.exports = app;

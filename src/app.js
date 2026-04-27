const express = require("express");
const app = express();
const noteModel = require("./models/note.model");
app.use(express.json());

// POST/notes => Create a note
// GET/notes=> Get all notes
// DELETE/notes/:id => Delete a note
// PATCH/notes/:id => Update a note
// note = {title, description}
app.post("/notes", async (req, res) => {
  const data = req.body; /**{title, description} */
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(201).json({
    message: "Note Created",
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find(); //[]

  res.status(200).json({
    message: "Notes fetched.",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;

  await noteModel.findOneAndDelete({
    _id: id,
  });

  res.status(200).json({
    message: "Note deleted successfully",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const description = req.body.description;
  await noteModel.findOneAndUpdate(
    {
      _id: id,
    },
    {
      description: description,
    },
  );

  res.status(200).json({
    message: "Note updated successfully",
  });
});
module.exports = app;

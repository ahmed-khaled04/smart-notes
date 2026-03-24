const Note = require("../models/Note");

// Create a new note
exports.createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const newNote = await Note.create({ title, content, user: req.user.id });
    console.log(req.user);
    res.status(201).json(newNote);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all notes
exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Update a Note
exports.updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, pinned } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { title, content, pinned },
      { returnDocument: "after" },
    );
    res.status(200).json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete a Note
exports.deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    await Note.findByIdAndDelete(id);
    res.json({ message: "Note Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

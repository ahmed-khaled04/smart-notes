const express = require("express");
const router = express.Router();

const {
  createNote,
  updateNote,
  getNotes,
  deleteNote,
} = require("../controllers/noteController.js");

router.post("/", createNote);
router.get("/", getNotes);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

module.exports = router;

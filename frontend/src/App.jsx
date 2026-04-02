import { useState, useEffect } from "react";
import {
  getNotes,
  createNote,
  deleteNote,
  updateNote,
} from "./services/noteServices";

import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";
import EditNoteForm from "./components/EditNoteForm";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";

function App() {
  const [page, setPage] = useState("signup");
  const [notes, setNotes] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  async function fetchNotes() {
    const data = await getNotes();
    setNotes(data);
  }

  async function addNote(newNote) {
    const data = await createNote(newNote);
    fetchNotes();
  }

  async function handleDelete(id) {
    await deleteNote(id);
    fetchNotes();
  }

  function handleEdit(note) {
    setSelectedNote(note);
    setIsEditModalOpen(true);
  }

  async function handleUpdateNote(id, updatedNote) {
    await updateNote(id, updatedNote);
    fetchNotes();
    setIsEditModalOpen(false);
    setSelectedNote(null);
  }

  async function handlePin(id, isPinned) {
    await updateNote(id, { pinned: isPinned });
    fetchNotes();
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  if (page === "signup") {
    return (
      <SignUp
        onSwitchToSignIn={() => setPage("signin")}
        onSignedUp={() => setPage("notes")}
      />
    );
  }

  if (page === "signin") {
    return (
      <SignIn
        onSwitchToSignUp={() => setPage("signup")}
        onSignedIn={() => setPage("notes")}
      />
    );
  }

  return (
    <>
      <h1>Add Note</h1>
      <NoteForm addNote={addNote} />
      <h1>My Notes</h1>
      <NoteList
        notes={notes}
        deleteNote={handleDelete}
        editNote={handleEdit}
        pinNote={handlePin}
      />
      <EditNoteForm
        isOpen={isEditModalOpen}
        note={selectedNote}
        onClose={() => setIsEditModalOpen(false)}
        updateNote={handleUpdateNote}
      />
    </>
  );
}

export default App;

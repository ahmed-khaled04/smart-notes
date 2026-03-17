import { useState } from "react";

function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [pinned, setPinned] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newNote = { title, content, pinned };

    addNote(newNote);

    setTitle("");
    setContent("");
    setPinned(false);
  };

  return (
    <>
      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
          }}
        ></textarea>
        <label>
          <input
            type="checkbox"
            checked={pinned}
            onChange={(e) => {
              setPinned(e.target.checked);
            }}
          />
          Pin Note
        </label>
        <button type="submit">Add Note</button>
      </form>
    </>
  );
}

export default NoteForm;

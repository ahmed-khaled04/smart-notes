import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote, editNote, pinNote }) {
  return (
    <>
      <div className="notes-container">
        {notes.map((note) => (
          <NoteItem
            key={note._id}
            note={note}
            deleteNote={deleteNote}
            editNote={editNote}
            pinNote={pinNote}
          />
        ))}
      </div>
    </>
  );
}

export default NoteList;

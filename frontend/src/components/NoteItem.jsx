function NoteItem({ note, deleteNote, editNote, pinNote }) {
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      console.log("Delete note:", note._id);
      deleteNote(note._id);
    }
  };

  const handleUpdatePin = () => {
    pinNote(note._id, !note.pinned);
  };

  return (
    <>
      <div className={`note-container ${note.pinned ? "pinned" : ""}`}>
        {note.pinned && <div className="pin-indicator">📌</div>}
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <div className="note-actions">
          <button
            className={`pin-btn ${note.pinned ? "active" : ""}`}
            onClick={handleUpdatePin}
            title={note.pinned ? "Unpin note" : "Pin note"}
          >
            {note.pinned ? "📌 Pinned" : "📌 Pin"}
          </button>
          <button className="edit-btn" onClick={() => editNote(note)}>
            Edit
          </button>
          <button className="delete-btn" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </>
  );
}

export default NoteItem;

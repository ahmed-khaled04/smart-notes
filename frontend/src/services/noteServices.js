const API_URL = import.meta.env.VITE_API_URL;

// Get all notes
export async function getNotes() {
  const res = await fetch(`${API_URL}/notes`);
  const data = await res.json();
  return data;
}

// Create Note
export async function createNote(note) {
  const res = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  });
  const data = await res.json();
  return data;
}

// Delete Note
export async function deleteNote(id) {
  try {
    const res = await fetch(`${API_URL}/notes/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      throw new Error(`Failed to delete note: ${res.status}`);
    }
    const data = await res.json();
    console.log("Deleted Data : ", data);
  } catch (err) {
    console.error("Error deleting note", err.message);
  }
}

// Updating Note
export async function updateNote(id, updatedNote) {
  try {
    const res = await fetch(`${API_URL}/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedNote),
    });

    if (!res.ok) {
      throw new Error(`Failed to update note : ${res.status}`);
    }
    const data = await res.json();
    console.log("Updated note :", data);
  } catch (err) {
    console.error("Error updating note :", err.message);
  }
}

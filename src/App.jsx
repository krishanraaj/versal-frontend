import React, { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const backendURL = "http://localhost:8000/api/note";

  const fetchNotes = async () => {
    try {
      const res = await fetch(backendURL);
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    if (!title || !content) {
      alert("Please enter title and content");
      return;
    }
    try {
      const res = await fetch(backendURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const data = await res.json();
      setNotes([...notes, data]);
      setTitle("");
      setContent("");
    } catch (err) {
      console.error(err);
    }
  };

  const deleteNote = async (_id) => {
  try {
    const res = await fetch(`${backendURL}/${_id}`, { method: "DELETE" });
    const data = await res.json();

    if (res.ok) {
      // Remove deleted note from state
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== _id));
    } else {
      alert(data.error || "Failed to delete note");
    }
  } catch (err) {
    console.error(err);
    alert("Something went wrong while deleting the note");
  }
};




  // Styles
  const appStyle = {
    height: "100vh",           // Full screen height
    width: "100vw",            // Full screen width
    display: "flex",
    flexDirection: "column",
    alignItems: "center",      // Horizontal center
    justifyContent: "flex-start", // Start from top
    padding: "20px",
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f4f4f9",
    color: "#333",
    overflowY: "auto",
  };

  const containerStyle = {
    width: "100%",            // Full width
    maxWidth: "1200px",       // Optional max width for large screens
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const formStyle = {
    width: "90%",              // Responsive width for form
    maxWidth: "600px",
    display: "flex",
    flexDirection: "column",
    marginBottom: "30px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box",
  };

  const textareaStyle = { ...inputStyle, resize: "vertical", minHeight: "80px" };

  const buttonStyle = {
    backgroundColor: "#4b49ac",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "1rem",
    alignSelf: "flex-end",
  };

  const noteCardStyle = {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "15px 20px",
    marginBottom: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    width: "90%",          // Full width responsive
    maxWidth: "600px",
    boxSizing: "border-box",
    position: "relative",
  };

  const deleteButtonStyle = {
    position: "absolute",
    top: "15px",
    right: "15px",
    padding: "5px 10px",
    borderRadius: "8px",
    fontSize: "0.85rem",
    cursor: "pointer",
    backgroundColor: "#ff4d4d",
    color: "#fff",
    border: "none",
  };

  const headingStyle = { textAlign: "center", color: "#4b49ac", marginBottom: "20px" };

  return (
    <div style={appStyle}>
      <h1 style={headingStyle}>Notes App</h1>

      {/* Form */}
      <div style={formStyle}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={textareaStyle}
        />
        <button onClick={addNote} style={buttonStyle}>
          Add Note
        </button>
      </div>

      {/* Notes List */}
      {notes.map((note) => (
        <div key={note._id} style={noteCardStyle}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button style={deleteButtonStyle} onClick={() => deleteNote(note._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;

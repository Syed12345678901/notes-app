import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [editIndex, setEditIndex] = useState(null)
  const [notes, setNotes] = useState(() => {
    const savedItems = localStorage.getItem("notes");
    return savedItems ? JSON.parse(savedItems) : []
  })

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes])

  function deleteNote (index) {
    const updatedNote = notes.filter((_, i) => i!==index)
    setNotes(updatedNote)
  }

  function editNote (index) {
    setTitle(notes[index].title)
    setContent(notes[index].content)
    setEditIndex(index)
  }

  function addNote () {
    if (!title && !content) return;

    if (editIndex !== null) {
      const updatedNotes = notes.map((note, index) => index === editIndex ? {title, content} : note)

      setNotes(updatedNotes)
      setEditIndex(null)
    }
    else {
    const newNote = {
      title: title,
      content: content
    }

    setNotes([...notes, newNote])
  }
    setTitle("");
    setContent("")
  }

  return (
     <div>
      <input
        placeholder="Add title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Add content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={addNote}>{editIndex !== null ? "Update Note" : "Add Note"}</button>
      {notes.map((note, index) => (
      <div key={index}>
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <button onClick={() => deleteNote(index)}>Delete Note</button>
        <button onClick={() => editNote(index)}>Edit Note</button>
      </div>
      ))}
    </div>
  )

}

export default App

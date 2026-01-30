import { useEffect, useState } from "react";

export const useNotes = () => {
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("users")) || [];
    setNotes(saved);
  }, []);

 
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(notes));
  }, [notes]);

 const addNote = (name) => {
   const now = new Date();
   const formattedTime = `${now.toLocaleDateString()} ${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;

   const newNote = {
     id: Date.now(),
     name,
     createdAt: formattedTime,
   };
   setNotes([newNote, ...notes]);
 };


  const updateNote = (id, name) => {
    setNotes(notes.map((n) => (n.id === id ? { ...n, name } : n)));
    setEditId(null);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return { notes, editId, setEditId, addNote, updateNote, deleteNote };
};

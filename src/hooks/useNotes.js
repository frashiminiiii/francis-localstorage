import { useEffect, useState } from "react";

const STORAGE_KEY = "notes";
const LEGACY_STORAGE_KEY = "users";

export const useNotes = () => {
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : [];
      setNotes(Array.isArray(saved) ? saved : []);
    } catch {
      setNotes([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const addNote = (name) => {
    const now = new Date();
    const formattedTime = `${now.toLocaleDateString()} ${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;

    const newNote = {
      id: Date.now(),
      name,
      createdAt: formattedTime,
    };
    setNotes((prev) => [newNote, ...prev]);
  };


  const updateNote = (id, name) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, name } : n)));
    setEditId(null);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return { notes, editId, setEditId, addNote, updateNote, deleteNote };
};

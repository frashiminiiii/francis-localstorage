import React, { useRef, useState } from "react";
import { useNotes } from "./hooks/useNotes";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  const { notes, editId, setEditId, addNote, updateNote, deleteNote } =
    useNotes();

  const handleSubmit = () => {
    if (!name.trim()) return;

    if (editId) updateNote(editId, name);
    else addNote(name);

    setName("");
    inputRef.current.focus();
  };

  const startEdit = (note) => {
    setEditId(note.id);
    setName(note.name);
    inputRef.current.focus();
  };

  const cancelEdit = () => {
    setEditId(null);
    setName("");
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden font-sans selection:bg-teal-500/30 selection:text-teal-50">
      
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-teal-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-emerald-900/20 rounded-full blur-[100px] pointer-events-none"></div>

   
      <div className="relative z-10 max-w-2xl mx-auto px-4 py-12">
       
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold text-teal-200 mb-1">
            Notes CRUD (localStorage)
          </h1>
          <p className="text-slate-400 text-sm">
            Wireframe-friendly layout to demo CRUD + localStorage.
          </p>
        </div>

      
        <NoteForm
          currentName={name}
          setCurrentName={setName}
          isEditing={!!editId}
          onSubmit={handleSubmit}
          onCancel={cancelEdit}
          inputRef={inputRef}
          title="Create Note" 
          placeholder="Enter a note" 
          addButtonText="Add Note" 
        />

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
            <h3 className="text-teal-400 font-bold tracking-widest uppercase text-xs">
              Notes
            </h3>
          </div>

          <NoteList notes={notes} onEdit={startEdit} onDelete={deleteNote} />
        </div>
      </div>
    </div>
  );
}

export default App;

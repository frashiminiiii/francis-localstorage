import React, { useRef, useState } from "react";
import { useNotes } from "./hooks/useNotes";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  const { notes, editId, setEditId, addNote, updateNote, deleteNote } =
    useNotes();
  const todayLabel = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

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
    <div className="min-h-screen relative overflow-hidden selection:bg-emerald-400/30 selection:text-emerald-50">
      <div className="soft-grid absolute inset-0"></div>
      <div className="absolute top-[-12%] left-[-8%] w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-15%] right-[-6%] w-[560px] h-[560px] bg-emerald-300/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-10 md:py-14">
        <div className="fade-up mb-7 md:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-slate-900/40 px-4 py-1.5 text-xs text-emerald-100/90">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-300"></span>
            {todayLabel}
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-emerald-50">
            Notes dashboard
          </h1>
          <p className="mt-2 text-sm md:text-base text-emerald-100/65 max-w-xl">
            Clean local-first notes with fast create, edit, and delete actions.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <div className="rounded-xl border border-emerald-100/20 bg-slate-900/55 px-4 py-2">
              <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-200/55">Total Notes</p>
              <p className="text-2xl font-semibold text-emerald-50">{notes.length}</p>
            </div>
            <div className="rounded-xl border border-emerald-100/20 bg-slate-900/55 px-4 py-2">
              <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-200/55">Mode</p>
              <p className="text-sm font-semibold text-emerald-100">{editId ? "Editing" : "Creating"}</p>
            </div>
          </div>
        </div>

        <div className="fade-up fade-up-delay rounded-3xl border border-emerald-200/15 bg-slate-900/45 p-4 md:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <NoteForm
            currentName={name}
            setCurrentName={setName}
            isEditing={!!editId}
            onSubmit={handleSubmit}
            onCancel={cancelEdit}
            inputRef={inputRef}
            title={editId ? "Edit Note" : "Create Note"}
            placeholder="Write a thought..."
            addButtonText="Add Note"
          />

          <div className="bg-slate-950/35 backdrop-blur-sm border border-emerald-100/10 rounded-2xl p-5 md:p-6">
            <div className="flex justify-between items-center mb-5 border-b border-emerald-100/10 pb-4">
              <h3 className="text-emerald-200 font-bold tracking-[0.22em] uppercase text-[11px]">
                Notes
              </h3>
              <span className="text-xs text-emerald-100/60">
                {notes.length === 0 ? "No entries yet" : `${notes.length} item${notes.length > 1 ? "s" : ""}`}
              </span>
            </div>

            <NoteList notes={notes} onEdit={startEdit} onDelete={deleteNote} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

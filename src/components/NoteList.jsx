import NoteItem from "./NoteItem";

const NoteList = ({ notes, onEdit, onDelete }) => {
  if (notes.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed border-slate-700 rounded-xl bg-slate-800/30">
        <p className="text-lg font-medium text-slate-400">No notes yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default NoteList;

import NoteItem from "./NoteItem";

const NoteList = ({ notes, onEdit, onDelete }) => {
  if (notes.length === 0) {
    return (
      <div className="text-center py-12 border border-dashed border-emerald-100/25 rounded-2xl bg-slate-900/35">
        <p className="text-lg font-semibold text-emerald-50/85">No notes yet.</p>
        <p className="mt-1 text-sm text-emerald-100/45">Add your first note above to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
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

import { Edit2, Trash2 } from "lucide-react";

const NoteItem = ({ note, onEdit, onDelete }) => {
  return (
    <div className="bg-slate-900/60 border border-emerald-100/12 p-4 rounded-2xl flex justify-between items-center hover:bg-slate-900 transition-colors">
      <div className="flex flex-col flex-grow pr-4">
        <span className="text-emerald-50 font-medium break-words leading-snug">
          {note.name}
        </span>
        <small className="text-emerald-100/45 text-xs mt-1.5">
          {note.createdAt}
        </small>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(note)}
          className="p-2.5 bg-slate-800/80 text-emerald-300 hover:bg-emerald-400 hover:text-slate-950 rounded-xl transition-colors"
          aria-label="Edit note"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(note.id)}
          className="p-2.5 bg-slate-800/80 text-rose-300 hover:bg-rose-500 hover:text-white rounded-xl transition-colors"
          aria-label="Delete note"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default NoteItem;

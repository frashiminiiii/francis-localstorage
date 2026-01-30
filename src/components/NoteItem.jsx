import { Edit2, Trash2 } from "lucide-react";

const NoteItem = ({ note, onEdit, onDelete }) => {
  return (
    <div className="bg-slate-800/40 border border-slate-700/50 p-4 rounded-xl flex justify-between items-center hover:bg-slate-800 transition-all">
      <div className="flex flex-col flex-grow pr-4">
        <span className="text-slate-200 font-medium break-words">
          {note.name}
        </span>
        <small className="text-slate-400 text-xs mt-1">
          {note.createdAt} 
        </small>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(note)}
          className="p-2 bg-slate-700/50 text-teal-400 hover:bg-teal-500 hover:text-white rounded-lg"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(note.id)}
          className="p-2 bg-slate-700/50 text-slate-400 hover:bg-rose-500 hover:text-white rounded-lg"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default NoteItem;

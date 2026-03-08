import { Plus, Save, X } from "lucide-react";

const NoteForm = ({
  currentName,
  setCurrentName,
  isEditing,
  onSubmit,
  onCancel,
  inputRef,
  title = "Create Note",
  placeholder = "Enter a note",
  addButtonText = "Add Note",
}) => {
  return (
    <div className="bg-slate-900/65 backdrop-blur-md p-5 md:p-6 rounded-2xl border border-emerald-100/15 shadow-lg mb-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-300/70 via-teal-300/70 to-emerald-300/70"></div>
      <h2 className="text-lg md:text-xl font-bold text-emerald-50 mb-4">{title}</h2>

      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={currentName}
          onChange={(e) => setCurrentName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
          className="flex-1 bg-slate-950/70 text-emerald-50 border border-emerald-100/20 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-400/70 placeholder:text-emerald-100/35"
        />

        {isEditing ? (
          <div className="flex gap-2 sm:self-auto">
            <button
              onClick={onSubmit}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 text-sm font-bold transition-colors"
            >
              <Save size={16} /> Save
            </button>
            <button
              onClick={onCancel}
              className="bg-slate-700 hover:bg-slate-600 text-emerald-50 px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 text-sm font-bold transition-colors"
            >
              <X size={16} /> Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={onSubmit}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 text-sm font-bold transition-colors"
          >
            <Plus size={16} /> {addButtonText}
          </button>
        )}
      </div>
    </div>
  );
};

export default NoteForm;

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
    <div className="bg-slate-800/80 backdrop-blur-md p-6 rounded-xl border border-teal-500/20 shadow-lg mb-8 relative overflow-hidden">

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-400"></div>

      <h2 className="text-xl font-bold text-teal-100 mb-4">{title}</h2>


      <div className="flex gap-2 items-center">
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={currentName}
          onChange={(e) => setCurrentName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
          className="flex-1 bg-slate-900/60 text-teal-50 border border-slate-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        {isEditing ? (
          <div className="flex gap-2">
            <button
              onClick={onSubmit}
              className="bg-teal-600 hover:bg-teal-500 text-white px-3 py-2 rounded-lg flex items-center gap-1 text-sm font-bold"
            >
              <Save size={16} /> Save
            </button>
            <button
              onClick={onCancel}
              className="bg-slate-600 hover:bg-slate-500 text-white px-3 py-2 rounded-lg flex items-center gap-1 text-sm font-bold"
            >
              <X size={16} /> Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={onSubmit}
            className="bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-lg flex items-center gap-1 text-sm font-bold"
          >
            <Plus size={16} /> {addButtonText}
          </button>
        )}
      </div>
    </div>
  );
};

export default NoteForm;

import NoteCard from "./NoteCard";
import { StickyNote } from "lucide-react";

function NotesGrid({
  notes,
  handleEdit,
  handleDelete,
  handleColor,
}) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-24 text-gray-400">

        <div className="w-24 h-24 rounded-full bg-[#3c4043] flex items-center justify-center">

          <StickyNote size={48} />

        </div>

        <h2 className="mt-6 text-2xl font-medium">
          Notes you add appear here
        </h2>

        <p className="mt-2 text-gray-500">
          Create your first note to get started.
        </p>

      </div>
    );
  }

  return (
    <div className="px-8 py-8">

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleColor={handleColor}
          />
        ))}

      </div>

    </div>
  );
}

export default NotesGrid;
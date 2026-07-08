  import {
    Pencil,
    Trash2,
    Palette,
    Pin,
  } from "lucide-react";

  function NoteCard({
    note,
    handleEdit,
    handleDelete,
    handleColor,
  }) {
    const colors = [
      "#ffffff",
      "#F28B82",
      "#FBBC04",
      "#FFF475",
      "#CCFF90",
      "#A7FFEB",
      "#CBF0F8",
      "#D7AEFB",
    ];

    return (
      <div
        className="group rounded-2xl border border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300 p-4"
        style={{
          backgroundColor: note.color,
        }}
      >
        {/* Pin Icon */}
        <div className="flex justify-end mb-2">

          <button className="opacity-0 group-hover:opacity-100 transition">
            <Pin
              size={18}
              className="text-gray-700 hover:text-black"
            />
          </button>

        </div>

        {/* Title */}
        {note.title && (
          <h2 className="text-lg font-semibold text-black mb-2 break-words">
            {note.title}
          </h2>
        )}

        {/* Description */}
        <p className="text-gray-800 whitespace-pre-wrap break-words min-h-[70px]">
          {note.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6">

          {/* Color Picker */}
          <div className="flex items-center gap-1">

            <Palette size={18} className="text-gray-700" />

            {colors.map((color) => (
              <button
                key={color}
                onClick={() => handleColor(note.id, color)}
                className="w-5 h-5 rounded-full border hover:scale-110 transition"
                style={{
                  backgroundColor: color,
                }}
              />
            ))}

          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">

            <button
              onClick={() => handleEdit(note)}
              className="p-2 rounded-full hover:bg-white/40 transition"
            >
              <Pencil
                size={18}
                className="text-blue-600"
              />
            </button>

            <button
              onClick={() => handleDelete(note.id)}
              className="p-2 rounded-full hover:bg-white/40 transition"
            >
              <Trash2
                size={18}
                className="text-red-600"
              />
            </button>

          </div>

        </div>

      </div>
    );
  }

  export default NoteCard;
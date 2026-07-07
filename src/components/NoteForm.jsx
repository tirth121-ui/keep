import { useState } from "react";
import {
  Palette,
  Image,
  Bell,
  UserPlus,
  MoreVertical,
} from "lucide-react";

function NoteForm({
  title,
  description,
  setTitle,
  setDescription,
  handleSubmit,
  editId,
}) {
  const [expanded, setExpanded] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#ffffff");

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

  const addNote = () => {
    handleSubmit(selectedColor);

    if (!editId) {
      setExpanded(false);
      setSelectedColor("#ffffff");
    }
  };

  const closeForm = () => {
    setExpanded(false);
    setTitle("");
    setDescription("");
    setSelectedColor("#ffffff");
  };

  return (
    <div className="flex justify-center mt-10 px-4">

      <div
        className="bg-[#2d2e30] border border-gray-700 rounded-xl shadow-lg w-full max-w-xl"
        style={{ backgroundColor: selectedColor }}
      >

        {expanded && (
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent outline-none px-4 pt-4 text-lg font-semibold text-black"
          />
        )}

        <textarea
          placeholder="Take a note..."
          rows={expanded ? 5 : 1}
          value={description}
          onClick={() => setExpanded(true)}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full resize-none bg-transparent outline-none px-4 py-3 text-black placeholder:text-gray-700"
        />

        {expanded && (
          <>
            {/* Icons */}
            <div className="flex justify-between items-center px-4 py-2">

              <div className="flex gap-3">

                <Image
                  size={20}
                  className="cursor-pointer hover:text-blue-600"
                />

                <Bell
                  size={20}
                  className="cursor-pointer hover:text-blue-600"
                />

                <UserPlus
                  size={20}
                  className="cursor-pointer hover:text-blue-600"
                />

                <MoreVertical
                  size={20}
                  className="cursor-pointer hover:text-blue-600"
                />

              </div>

              {/* Color Picker */}
              <div className="flex items-center gap-2">

                <Palette size={18} />

                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className="w-6 h-6 rounded-full border-2 hover:scale-110 transition"
                    style={{
                      backgroundColor: color,
                    }}
                  />
                ))}

              </div>

            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 px-4 pb-4">

              <button
                onClick={closeForm}
                className="px-5 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                Close
              </button>

              <button
                onClick={addNote}
                className="px-5 py-2 bg-yellow-400 rounded-lg hover:bg-yellow-500 font-medium transition"
              >
                {editId ? "Update" : "Add"}
              </button>

            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default NoteForm;
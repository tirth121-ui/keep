// import { useState } from "react";
// import Header from "./components/Header";
// import NoteForm from "./components/NoteForm";
// import NotesGrid from "./components/NotesGrid";


// function App() {
//   // Notes State
//   const [notes, setNotes] = useState([]);

//   // Form State
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");

//   // Search State
//   const [search, setSearch] = useState("");

//   // Edit State
//   const [editId, setEditId] = useState(null);

//   // Add / Update Note
//   const handleSubmit = () => {
//     if (title.trim() === "" && description.trim() === "") return;

//     if (editId !== null) {
//       const updatedNotes = notes.map((note) =>
//         note.id === editId
//           ? {
//               ...note,
//               title,
//               description,
//             }
//           : note
//       );

//       setNotes(updatedNotes);
//       setEditId(null);
//     } else {
//       const newNote = {
//         id: Date.now(),
//         title,
//         description,
//       };

//       setNotes([newNote, ...notes]);
//     }

//     setTitle("");
//     setDescription("");
//   };

//   // Delete Note
//   const handleDelete = (id) => {
//     setNotes(notes.filter((note) => note.id !== id));
//   };

//   // Edit Note
//   const handleEdit = (note) => {
//     setTitle(note.title);
//     setDescription(note.description);
//     setEditId(note.id);

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // Search Filter
//   const filteredNotes = notes.filter((note) => {
//     const value = search.toLowerCase();

//     return (
//       note.title.toLowerCase().includes(value) ||
//       note.description.toLowerCase().includes(value)
//     );
//   });

//   return (
//     <div className="min-h-screen bg-[#f1f3f4]">

//       <Header
//         search={search}
//         setSearch={setSearch}
//       />

//       <NoteForm
//         title={title}
//         description={description}
//         setTitle={setTitle}
//         setDescription={setDescription}
//         handleSubmit={handleSubmit}
//         editId={editId}
//       />

//       <NotesGrid
//         notes={filteredNotes}
//         handleDelete={handleDelete}
//         handleEdit={handleEdit}
//       />

//     </div>
//   );
// }

// export default App;
import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import NoteForm from "./components/NoteForm";
import NotesGrid from "./components/NotesGrid";

function App() {
  // Notes State
  const [notes, setNotes] = useState([]);

  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Search State
  const [search, setSearch] = useState("");

  // Edit State
  const [editId, setEditId] = useState(null);

  // Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // ===========================
  // Add / Update Note
  // ===========================

  const handleSubmit = () => {
    if (title.trim() === "" && description.trim() === "") return;

    if (editId !== null) {
      const updatedNotes = notes.map((note) =>
        note.id === editId
          ? {
              ...note,
              title,
              description,
            }
          : note
      );

      setNotes(updatedNotes);
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        title,
        description,
        color: "#ffffff",
      };

      setNotes([newNote, ...notes]);
    }

    setTitle("");
    setDescription("");
  };

  // ===========================
  // Delete Note
  // ===========================

  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // ===========================
  // Edit Note
  // ===========================

  const handleEdit = (note) => {
    setTitle(note.title);
    setDescription(note.description);
    setEditId(note.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ===========================
  // Change Color
  // ===========================

  const handleColor = (id, color) => {
    const updated = notes.map((note) =>
      note.id === id
        ? {
            ...note,
            color,
          }
        : note
    );

    setNotes(updated);
  };

  // ===========================
  // Search
  // ===========================

  const filteredNotes = notes.filter((note) => {
    const value = search.toLowerCase();

    return (
      note.title.toLowerCase().includes(value) ||
      note.description.toLowerCase().includes(value)
    );
  });

  return (
    <div className="min-h-screen bg-[#202124] text-white">

      <Header
        search={search}
        setSearch={setSearch}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex">

        <Sidebar sidebarOpen={sidebarOpen} />

        <main
          className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? "ml-64" : "ml-20"
          }`}
        >

          <NoteForm
            title={title}
            description={description}
            setTitle={setTitle}
            setDescription={setDescription}
            handleSubmit={handleSubmit}
            editId={editId}
          />

          <NotesGrid
            notes={filteredNotes}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
            handleColor={handleColor}
          />

        </main>

      </div>

    </div>
  );
}

export default App;
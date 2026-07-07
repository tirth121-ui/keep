// import NoteCard from "./NoteCard";

// function NotesList({ notes, handleDelete, handleEdit }) {
//   return (
//     <div className="max-w-7xl mx-auto p-6">

//       {notes.length === 0 ? (
//         <h2 className="text-center text-gray-500 mt-20 text-xl">
//           No Notes Yet
//         </h2>
//       ) : (
//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

//           {notes.map((note) => (
//             <NoteCard
//               key={note.id}
//               note={note}
//               handleDelete={handleDelete}
//               handleEdit={handleEdit}
//             />
//           ))}

//         </div>
//       )}

//     </div>
//   );
// }

// export default NotesList;
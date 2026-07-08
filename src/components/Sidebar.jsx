// import {
//   Lightbulb,
//   Bell,
//   Pencil,
//   Archive,
//   Trash2,
//   X,
// } from "lucide-react";

// function Sidebar({
//   sidebarOpen,
//   setSidebarOpen,
// }) {

//   const menuItems = [
//     {
//       title: "Notes",
//       icon: <Lightbulb size={22} />,
//       active: true,
//     },
//     {
//       title: "Reminders",
//       icon: <Bell size={22} />,
//     },
//     {
//       title: "Edit Labels",
//       icon: <Pencil size={22} />,
//     },
//     {
//       title: "Archive",
//       icon: <Archive size={22} />,
//     },
//     {
//       title: "Trash",
//       icon: <Trash2 size={22} />,
//     },
//   ];

//   return (
//     <>
//       {/* Overlay */}

//       {sidebarOpen && (
//         <div
//           onClick={() => setSidebarOpen(false)}
//           className="fixed inset-0 bg-black/50 z-30 lg:hidden"
//         />
//       )}

//       <aside
//         className={`
//         fixed
//         top-0
//         left-0
//         h-screen
//         bg-[#202124]
//         border-r
//         border-gray-700
//         z-40

//         transition-all
//         duration-300

//         ${sidebarOpen
//           ? "translate-x-0 w-64"
//           : "-translate-x-full lg:translate-x-0 lg:w-20"
//         }
//         `}
//       >

//         {/* Header */}

//         <div className="h-16 flex items-center justify-between px-5 border-b border-gray-700">

//           <h2 className="text-xl font-semibold text-white">
//             Keep
//           </h2>

//           <button
//             onClick={() => setSidebarOpen(false)}
//             className="lg:hidden"
//           >
//             <X size={24} />
//           </button>

//         </div>

//         {/* Menus */}

//         <div className="mt-3">

//           {menuItems.map((item) => (

//             <button
//               key={item.title}
//               className={`
//               w-full
//               flex
//               items-center

//               ${sidebarOpen
//                 ? "gap-5 px-6 justify-start"
//                 : "justify-center"
//               }

//               py-4

//               rounded-r-full

//               transition

//               ${item.active
//                 ? "bg-yellow-200 text-black"
//                 : "text-gray-300 hover:bg-[#3c4043]"
//               }
//               `}
//             >

//               {item.icon}

//               {sidebarOpen && (
//                 <span>
//                   {item.title}
//                 </span>
//               )}

//             </button>

//           ))}

//         </div>

//       </aside>
//     </>
//   );
// }

// export default Sidebar;

import {
  Lightbulb,
  Bell,
  Pencil,
  Archive,
  Trash2,
  X,
} from "lucide-react";

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  activeMenu,
  setActiveMenu,
}) {
  const menuItems = [
    {
      title: "Notes",
      icon: <Lightbulb size={22} />,
    },
    {
      title: "Reminders",
      icon: <Bell size={22} />,
    },
    {
      title: "Edit Labels",
      icon: <Pencil size={22} />,
    },
    {
      title: "Archive",
      icon: <Archive size={22} />,
    },
    {
      title: "Trash",
      icon: <Trash2 size={22} />,
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen bg-[#202124] border-r border-gray-700 transition-all duration-300
        ${
          sidebarOpen
            ? "translate-x-0 w-64"
            : "-translate-x-full lg:translate-x-0 lg:w-20"
        }`}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-gray-700">

          <h2
            className={`text-xl font-semibold ${
              sidebarOpen ? "block" : "hidden lg:hidden"
            }`}
          >
            Keep
          </h2>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={24} />
          </button>

        </div>

        {/* Menu */}
        <div className="mt-4">

          {menuItems.map((item) => (
            <button
              key={item.title}
              onClick={() => {
                setActiveMenu(item.title);

                if (window.innerWidth < 1024) {
                  setSidebarOpen(false);
                }
              }}
              className={`w-full flex items-center transition-all duration-300 rounded-r-full py-4
              ${
                sidebarOpen
                  ? "gap-5 px-6 justify-start"
                  : "justify-center"
              }
              ${
                activeMenu === item.title
                  ? "bg-[#41331c] text-yellow-300"
                  : "text-gray-300 hover:bg-[#3c4043]"
              }`}
            >
              {item.icon}

              {sidebarOpen && (
                <span className="font-medium">
                  {item.title}
                </span>
              )}
            </button>
          ))}

        </div>
      </aside>
    </>
  );
}

export default Sidebar;
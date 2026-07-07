import {
  Lightbulb,
  Bell,
  Pencil,
  Archive,
  Trash2,
} from "lucide-react";

function Sidebar({ sidebarOpen }) {
  const menuItems = [
    {
      id: 1,
      title: "Notes",
      icon: <Lightbulb size={22} />,
      active: true,
    },
    {
      id: 2,
      title: "Reminders",
      icon: <Bell size={22} />,
      active: false,
    },
    {
      id: 3,
      title: "Edit Labels",
      icon: <Pencil size={22} />,
      active: false,
    },
    {
      id: 4,
      title: "Archive",
      icon: <Archive size={22} />,
      active: false,
    },
    {
      id: 5,
      title: "Trash",
      icon: <Trash2 size={22} />,
      active: false,
    },
  ];

  return (
    <aside
      className={`fixed top-16 left-0 h-[calc(100vh-64px)] bg-[#202124] border-r border-gray-700 transition-all duration-300 overflow-hidden ${
        sidebarOpen ? "w-64" : "w-20"
      }`}
    >
      <div className="mt-4">

        {menuItems.map((item) => (

          <button
            key={item.id}
            className={`w-full flex items-center ${
              sidebarOpen ? "justify-start px-6" : "justify-center"
            } gap-4 py-4 rounded-r-full transition-all duration-300
            ${
              item.active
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
  );
}

export default Sidebar;
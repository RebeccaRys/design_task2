import { useState } from "react";
import { FaHome, FaChartBar, FaCog } from "react-icons/fa";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  const menus = [
    { name: "Dashboard", icon: <FaHome /> },
    { name: "Reports", icon: <FaChartBar /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  return (
    <div
      className={`${
        open ? "w-64" : "w-20"
      } bg-gray-800 text-white h-screen p-4 transition-all duration-300`}
    >
      <button
        className="mb-6"
        onClick={() => setOpen(!open)}
      >
        {open ? "<<" : ">>"}
      </button>
      <ul>
        {menus.map((menu, i) => (
          <li key={i} className="flex items-center gap-3 p-2 hover:bg-gray-700 rounded-md cursor-pointer">
            <span className="text-xl">{menu.icon}</span>
            {open && <span>{menu.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

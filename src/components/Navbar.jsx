
import { useState } from "react";

function Navbar() {
  const [active, setActive] = useState("Home");

  const items = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact"
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/70 p-2 shadow-lg shadow-purple-500/10 backdrop-blur-xl">

        <span className="px-4 font-bold text-purple-400">
          NEZI.
        </span>

        {items.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setActive(item)}
            className={`relative rounded-full px-4 py-2 text-sm transition-all duration-300 ${
              active === item
                ? "bg-purple-600 text-white shadow-lg shadow-purple-500/40"
                : "text-gray-300 hover:text-purple-400"
            }`}
          >
            {item}
          </a>
        ))}

      </div>
    </nav>
  );
}

export default Navbar;

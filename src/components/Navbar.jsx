import { useState } from "react";

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About & Skills", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FAF8F5]/90 dark:bg-[#141312]/90 backdrop-blur-md border-b border-[#E6DFD5] dark:border-[#2A2725]">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Name */}
        <a
          href="#home"
          className="font-serif-elegant text-xl font-semibold tracking-tight text-[#1C1B1A] dark:text-[#F3EFEA]"
        >
          Princess<span className="text-[#B87D6B]">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ name, href }) => (
            <a
              key={name}
              href={href}
              className="text-sm text-[#5C5752] dark:text-[#B5AEA6] hover:text-[#B87D6B] dark:hover:text-[#D49A89] transition-colors"
            >
              {name}
            </a>
          ))}

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className="px-3.5 py-1.5 text-xs font-medium rounded-full border border-[#D8CFC4] dark:border-[#33302D] text-[#1C1B1A] dark:text-[#F3EFEA] hover:border-[#B87D6B] transition-colors"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 text-xs rounded-full border border-[#D8CFC4] dark:border-[#33302D]"
          >
            {darkMode ? "Light" : "Dark"}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="p-2 text-sm font-medium border border-[#D8CFC4] dark:border-[#33302D] rounded-lg"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 pt-2 flex flex-col gap-3 border-t border-[#E6DFD5] dark:border-[#2A2725] bg-[#FAF8F5] dark:bg-[#141312]">
          {navLinks.map(({ name, href }) => (
            <a
              key={name}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm py-1 text-[#5C5752] dark:text-[#B5AEA6] hover:text-[#B87D6B]"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
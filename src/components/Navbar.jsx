function Navbar({ darkMode, setDarkMode }) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFB]/80 dark:bg-[#0D0D10]/80 backdrop-blur-md border-b border-zinc-200/70 dark:border-zinc-800/80">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-amber-500 text-white font-bold text-xs flex items-center justify-center shadow-sm">
            PS
          </span>
          <span className="font-semibold text-sm tracking-tight text-zinc-900 dark:text-zinc-100">
            Princess Mae Salud
          </span>
        </a>

        <button
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle Dark or Light Mode"
          className="px-3.5 py-1.5 text-xs font-medium rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-rose-400 dark:hover:border-rose-500 transition-all shadow-sm"
        >
          {darkMode ? "☀ Light Mode" : "☾ Dark Mode"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
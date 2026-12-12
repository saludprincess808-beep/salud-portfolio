function Navbar({ darkMode, setDarkMode }) {
  return (
    <header className="sticky top-0 z-40 bg-[#F8FAFC]/85 dark:bg-[#0B0F19]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#top"
          className="font-heading text-base font-bold tracking-tight text-slate-900 dark:text-white"
        >
          PMS<span className="text-indigo-600 dark:text-indigo-400">.</span>
        </a>

        <button
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle Dark or Light Mode"
          className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-500 dark:hover:border-indigo-400 transition-colors"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
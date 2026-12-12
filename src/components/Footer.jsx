function Footer() {
  return (
    <footer className="max-w-4xl mx-auto px-6 py-16 mt-8 border-t border-slate-200/80 dark:border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-heading text-base font-bold text-slate-900 dark:text-white">
            Princess Mae Salud
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            saludprincess808@gmail.com
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:saludprincess808@gmail.com"
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition-colors"
          >
            Email Me
          </a>
          <a
            href="https://github.com/saludprincess808-beep"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium hover:border-indigo-500 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>

      <p className="mt-8 text-xs text-slate-400">
        © {new Date().getFullYear()} Princess Mae Salud. Built with React & Tailwind CSS.
      </p>
    </footer>
  );
}

export default Footer;
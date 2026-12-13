function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-6 pt-8 pb-16">
      <div className="p-8 rounded-3xl bg-white/90 dark:bg-zinc-900/80 backdrop-blur-sm border border-zinc-200/80 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-600 dark:text-rose-400">
            Let's Connect
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
            Princess Mae Salud
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            saludprincess808@gmail.com
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="mailto:saludprincess808@gmail.com"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-amber-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
          >
            Send an Email
          </a>
          <a
            href="https://github.com/aerazh"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-semibold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-zinc-400">
        © {new Date().getFullYear()} Princess Mae Salud. Designed & built with React + Vite and Tailwind CSS.
      </p>
    </footer>
  );
}

export default Footer;
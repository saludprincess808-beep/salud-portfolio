function Hero() {
  return (
    <section
      id="top"
      className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center flex flex-col items-center"
    >
      <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900">
        IT Student • Frontend & UI/UX
      </span>

      <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
        Princess Mae Salud
      </h1>

      <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
        Building responsive web interfaces and user-friendly mobile layouts
        shaped by a background in the performing arts.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="#projects"
          className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
        >
          Explore Projects
        </a>
        <a
          href="https://github.com/saludprincess808-beep"
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-500 text-sm font-medium transition-colors"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Hero;
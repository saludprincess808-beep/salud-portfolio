function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden max-w-5xl mx-auto px-6 pt-20 pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-gradient-to-r from-rose-200/40 via-amber-100/40 to-purple-200/40 dark:from-rose-900/20 dark:via-amber-900/15 dark:to-purple-900/20 blur-3xl"
      />

      <div className="relative max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
          BS Information Technology • Frontend & UI/UX
        </div>

        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.1]">
          Crafting digital spaces with{" "}
          <span className="font-editorial italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-600 dark:from-rose-400 dark:to-amber-300">
            clarity & stage presence.
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Hi, I'm <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Princess Mae Salud</strong>—an IT student with roots in the performing arts, bridging clean frontend code with human-centered design.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-medium hover:bg-rose-600 dark:hover:bg-rose-400 dark:hover:text-zinc-950 transition-colors shadow-sm"
          >
            View 8 Projects ↓
          </a>
          <a
            href="https://github.com/saludprincess808-beep"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-rose-400 text-sm font-medium transition-colors"
          >
            GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
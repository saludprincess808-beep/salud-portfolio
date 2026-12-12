function Hero() {
  return (
    <section
      id="home"
      className="max-w-5xl mx-auto px-6 py-24 md:py-32 flex flex-col items-start"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-[#B87D6B] font-medium mb-4">
        IT Student • Frontend & UI Enthusiast
      </p>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight text-[#1C1B1A] dark:text-[#F3EFEA] max-w-3xl">
        Princess Mae Salud
      </h1>

      <p className="mt-6 text-base sm:text-lg text-[#5C5752] dark:text-[#B5AEA6] max-w-2xl leading-relaxed">
        Bridging technology and human connection—crafting responsive web
        interfaces, thoughtful mobile layouts, and clear digital experiences
        shaped by a background in the performing arts.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="px-6 py-3 rounded-full bg-[#B87D6B] text-white text-sm font-medium hover:bg-[#A36A58] transition-colors"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 rounded-full border border-[#D8CFC4] dark:border-[#33302D] text-sm font-medium hover:border-[#B87D6B] transition-colors"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}

export default Hero;
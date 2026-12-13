import { skillCategories } from "../data/portfolioData";

function SkillCard({ category, skills }) {
  return (
    <div className="p-5 rounded-2xl bg-white/90 dark:bg-zinc-900/80 backdrop-blur-sm border border-zinc-200/80 dark:border-zinc-800 hover:border-rose-300 dark:hover:border-rose-800 transition-colors">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-3">
        {category}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-2.5 py-1 text-xs rounded-lg bg-zinc-100 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 border border-zinc-200/50 dark:border-zinc-700/50"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-10">
      <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-zinc-900/80 backdrop-blur-sm border border-zinc-200/80 dark:border-zinc-800 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-600 dark:text-rose-400 mb-3">
          <span>About Me</span>
          <span className="h-px w-8 bg-rose-300 dark:bg-rose-800" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
          From the Stage to Software Design
        </h2>

        <div className="mt-4 grid md:grid-cols-2 gap-6 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          <p>
            Hi, I'm Princess Mae Salud! As an IT student with roots in the
            performing arts, I love building technology that connects with
            people. Years of singing, acting, and modeling have shaped how I
            work—teaching me how to think on my feet, communicate clearly with
            teams, and pay close attention to how an audience experiences every
            detail.
          </p>
          <p>
            In my tech projects, I enjoy bridging the gap between concept and
            presentation, focusing on responsive web design, user-friendly
            mobile layouts, and project coordination. I am always excited to
            explore new creative tools, refine my craft, and bring fresh energy
            to every build.
          </p>
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {skillCategories.map(({ id, category, skills }) => (
            <SkillCard key={id} category={category} skills={skills} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
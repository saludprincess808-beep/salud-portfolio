import { skillCategories } from "../data/portfolioData";

function SkillCard({ category, skills }) {
  return (
    <div className="p-5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
        {category}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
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
    <section id="about" className="max-w-4xl mx-auto px-6 py-12">
      {/* Bio Box */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
          About Me
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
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
      </div>

      {/* 3-Column Skills Grid */}
      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        {skillCategories.map(({ id, category, skills }) => (
          <SkillCard key={id} category={category} skills={skills} />
        ))}
      </div>
    </section>
  );
}

export default About;
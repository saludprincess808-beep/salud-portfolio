import { skillCategories } from "../data/portfolioData";

function SkillGroup({ category, skills }) {
  return (
    <div className="p-6 rounded-2xl bg-[#F3EFEA]/70 dark:bg-[#1E1C1A] border border-[#E6DFD5] dark:border-[#2A2725]">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B87D6B] mb-4">
        {category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 text-xs rounded-full bg-[#FAF8F5] dark:bg-[#141312] text-[#3D3A37] dark:text-[#D6CFC7] border border-[#E6DFD5] dark:border-[#2E2B28]"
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
    <section
      id="about"
      className="max-w-5xl mx-auto px-6 py-20 border-t border-[#E6DFD5] dark:border-[#2A2725]"
    >
      <div className="grid md:grid-cols-12 gap-12 items-start">
        {/* Left Column: Background Story */}
        <div className="md:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B87D6B] font-medium">
            About Me
          </p>
          <h2 className="text-3xl font-semibold text-[#1C1B1A] dark:text-[#F3EFEA]">
            Where Logic Meets Stage Presence
          </h2>
          <p className="text-sm sm:text-base text-[#5C5752] dark:text-[#B5AEA6] leading-relaxed">
            Hi, I'm Princess Mae Salud! As an IT student with roots in the
            performing arts, I love building technology that connects with
            people. Years of singing, acting, and modeling have shaped how I
            work—teaching me how to think on my feet, communicate clearly with
            teams, and pay close attention to how an audience experiences every
            detail.
          </p>
          <p className="text-sm sm:text-base text-[#5C5752] dark:text-[#B5AEA6] leading-relaxed">
            In my tech projects, I enjoy bridging the gap between concept and
            presentation, focusing on responsive web design, user-friendly
            mobile layouts, and project coordination. I am always excited to
            explore new creative tools, refine my craft, and bring fresh energy
            to every build.
          </p>
        </div>

        {/* Right Column: Categorized Skills */}
        <div className="md:col-span-6 space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B87D6B] font-medium mb-2">
            Skills & Technologies
          </p>
          {skillCategories.map(({ id, category, skills }) => (
            <SkillGroup key={id} category={category} skills={skills} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
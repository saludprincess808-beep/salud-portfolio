import { useState, useMemo } from "react";
import { projectsData } from "../data/portfolioData";

function ProjectCard({ title, category, description, tech, image, githubUrl, liveUrl }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group rounded-2xl overflow-hidden bg-[#F3EFEA]/60 dark:bg-[#1E1C1A] border border-[#E6DFD5] dark:border-[#2A2725] flex flex-col justify-between transition-all hover:border-[#B87D6B]">
      <div>
        {/* UI Screenshot Preview Slot */}
        <div className="aspect-video w-full bg-[#EAE3D9] dark:bg-[#262320] overflow-hidden border-b border-[#E6DFD5] dark:border-[#2A2725] flex items-center justify-center">
          {!imgError ? (
            <img
              src={image}
              alt={`${title} UI Preview`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="text-center px-4">
              <p className="text-xs uppercase tracking-widest text-[#B87D6B] font-medium">
                UI Screenshot Placeholder
              </p>
              <p className="text-xs text-[#6E6862] dark:text-[#9E9790] mt-1">
                Add {image.replace("./", "public/")}
              </p>
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="p-6">
          <span className="text-[11px] uppercase tracking-widest text-[#B87D6B] font-medium">
            {category}
          </span>
          <h3 className="mt-1 text-lg font-semibold text-[#1C1B1A] dark:text-[#F3EFEA]">
            {title}
          </h3>
          <p className="mt-2 text-sm text-[#5C5752] dark:text-[#B5AEA6] leading-relaxed">
            {description}
          </p>

          {/* Tech Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            {tech.map((item) => (
              <span
                key={item}
                className="px-2.5 py-0.5 text-[11px] rounded-full bg-[#FAF8F5] dark:bg-[#141312] text-[#5C5752] dark:text-[#B5AEA6] border border-[#E6DFD5] dark:border-[#2E2B28]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="px-6 pb-6 pt-2 flex items-center gap-5 text-xs font-medium">
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="text-[#1C1B1A] dark:text-[#F3EFEA] hover:text-[#B87D6B] underline underline-offset-4"
        >
          GitHub Repo
        </a>
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="text-[#B87D6B] hover:underline underline-offset-4"
        >
          Live Demo →
        </a>
      </div>
    </article>
  );
}

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Web", "Mobile", "UI/UX"];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="max-w-5xl mx-auto px-6 py-20 border-t border-[#E6DFD5] dark:border-[#2A2725]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B87D6B] font-medium">
            Selected Works
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#1C1B1A] dark:text-[#F3EFEA]">
            Projects Showcase
          </h2>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-[#B87D6B] text-white"
                  : "border border-[#D8CFC4] dark:border-[#33302D] text-[#5C5752] dark:text-[#B5AEA6] hover:border-[#B87D6B]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 8 Project Cards Grid */}
      <div className="grid sm:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
import { useState, useMemo } from "react";
import { projectsData } from "../data/portfolioData";

function ProjectCard({ project, onSelect }) {
  const { number, title, category, subtitle, description, tech, image } = project;
  const [imgError, setImgError] = useState(false);

  return (
    <article
      onClick={() => onSelect(project)}
      className="cursor-pointer group rounded-2xl overflow-hidden bg-white/95 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 hover:border-rose-400 dark:hover:border-rose-500 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-800/80 overflow-hidden border-b border-zinc-200/70 dark:border-zinc-800 flex items-center justify-center">
          <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/90 dark:bg-zinc-900/90 text-zinc-800 dark:text-zinc-200 backdrop-blur-sm border border-zinc-200/60 dark:border-zinc-700/60">
            {number} • {category}
          </span>

          {!imgError ? (
            <img
              src={image}
              alt={`${title} UI Preview`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="text-center px-4">
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                UI Screenshot Slot ({number})
              </p>
              <p className="text-[11px] text-zinc-400 mt-1">
                Save image as {image.replace("./", "public/")}
              </p>
            </div>
          )}
        </div>

        <div className="p-6">
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
            {subtitle}
          </p>
          <h3 className="mt-1 text-lg font-bold text-zinc-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {tech.map((item) => (
            <span
              key={item}
              className="px-2.5 py-0.5 text-[11px] rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
            >
              {item}
            </span>
          ))}
        </div>

        <span className="shrink-0 text-xs font-semibold text-zinc-400 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
          Open →
        </span>
      </div>
    </article>
  );
}

function FullProjectView({ project, onBack }) {
  const { number, title, category, subtitle, description, highlights, tech, image, githubUrl } = project;
  const [imgError, setImgError] = useState(false);

  return (
    <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
      {/* Top Bar inside Full Project View */}
      <div className="px-6 py-4 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/70 dark:bg-zinc-950/40">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
        >
          ← Back to All Projects
        </button>

        <span className="text-xs font-medium text-rose-600 dark:text-rose-400">
          Project {number} / {category}
        </span>
      </div>

      <div className="w-full max-h-[440px] bg-zinc-100 dark:bg-zinc-800/70 border-b border-zinc-200/80 dark:border-zinc-800 overflow-hidden flex items-center justify-center">
        {!imgError ? (
          <img
            src={image}
            alt={`${title} Full UI`}
            onError={() => setImgError(true)}
            className="w-full h-full object-contain max-h-[440px]"
          />
        ) : (
          <div className="py-20 text-center px-4">
            <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
              UI Screenshot Preview ({image.replace("./", "public/")})
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              Drop your screenshot into public/projects/ to display it here.
            </p>
          </div>
        )}
      </div>

      <div className="p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-rose-600 dark:text-rose-400">
          {subtitle}
        </p>
        <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
          {description}
        </p>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
            Key Highlights & Deliverables
          </h4>
          <ul className="space-y-2">
            {highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200/80 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tech.map((item) => (
              <span
                key={item}
                className="px-3 py-1 text-xs font-medium rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200/60 dark:border-rose-800/50"
              >
                {item}
              </span>
            ))}
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold hover:bg-rose-600 dark:hover:bg-rose-400 transition-colors"
          >
            View on GitHub →
          </a>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const categories = ["All", "Web", "UI/UX", "Enterprise"];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectProject = (project) => {
    setActiveProject(project);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-600 dark:text-rose-400 mb-2">
            <span>Selected Works</span>
            <span className="h-px w-8 bg-rose-300 dark:bg-rose-800" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
            Projects Showcase
          </h2>
        </div>

        {!activeProject && (
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm"
                    : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-rose-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {activeProject ? (
        <FullProjectView
          project={activeProject}
          onBack={() => setActiveProject(null)}
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={handleSelectProject}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Projects;
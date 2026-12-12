import { useState, useMemo } from "react";
import { projectsData } from "../data/portfolioData";

function ProjectCard({ project, onSelect }) {
  const { title, category, description, tech, image } = project;
  const [imgError, setImgError] = useState(false);

  return (
    <article
      onClick={() => onSelect(project)}
      className="cursor-pointer group rounded-xl overflow-hidden bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all flex flex-col justify-between"
    >
      <div>
        {/* UI Screenshot Slot */}
        <div className="aspect-video w-full bg-slate-100 dark:bg-slate-800/80 overflow-hidden border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-center">
          {!imgError ? (
            <img
              src={image}
              alt={`${title} UI Preview`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="text-center px-4">
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                UI Screenshot Slot
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                {image.replace("./", "public/")}
              </p>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {category}
            </span>
            <span className="text-xs text-slate-400 group-hover:text-indigo-500 transition-colors">
              Preview →
            </span>
          </div>

          <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
            {title}
          </h3>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      {/* Tech Pills */}
      <div className="px-5 pb-5 flex flex-wrap gap-1.5">
        {tech.map((item) => (
          <span
            key={item}
            className="px-2 py-0.5 text-[11px] rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const categories = ["All", "Web", "Mobile", "UI/UX"];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="max-w-4xl mx-auto px-6 py-12">
      {/* Section Header + Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Projects
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Click any card to view details and links.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={setActiveProject}
          />
        ))}
      </div>

      {/* Interactive Modal Details View */}
      {activeProject && (
        <div
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {activeProject.category}
                </span>
                <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {activeProject.title}
                </h3>
              </div>

              <button
                onClick={() => setActiveProject(null)}
                className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
              >
                Close
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeProject.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeProject.tech.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 text-xs rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition-colors"
              >
                GitHub Repository
              </a>
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:border-indigo-500 transition-colors"
              >
                Live Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
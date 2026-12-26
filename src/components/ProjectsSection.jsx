import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolioData.js";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="reveal-on-scroll relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-lime-300">
            Selected work
          </p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Projects I’ve worked on
          </h2>
        </div>
        <p className="max-w-md leading-7 text-white/60">
          Two mobile projects turning real needs into practical digital tools
          for microfinance teams and agricultural communities in Malawi.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => {
          const ProjectCard = project.href ? "a" : "article";

          return (
            <ProjectCard
              key={project.title}
              {...(project.href ? { href: project.href } : {})}
              className={`reveal-on-scroll stagger-card group flex min-h-72 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-white no-underline transition duration-300 ${
                project.href
                  ? "hover:-translate-y-1 hover:border-lime-400/30 hover:bg-lime-400/[0.04]"
                  : ""
              }`}
              style={{ "--stagger": `${index * 120}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-lime-300">
                  0{index + 1}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs ${
                      project.status === "Complete"
                        ? "border-lime-300/25 bg-lime-300/10 text-lime-200"
                        : "border-amber-300/25 bg-amber-300/10 text-amber-200"
                    }`}
                  >
                    {project.status}
                  </span>
                  {project.href && (
                    <ArrowUpRight
                      className="text-white/30 transition group-hover:text-lime-300"
                      size={20}
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>

              <div className="mt-10">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 leading-7 text-white/55">
                  {project.description}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </ProjectCard>
          );
        })}
      </div>
    </section>
  );
}

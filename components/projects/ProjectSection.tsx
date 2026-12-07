import { projects } from "@/data/projects";

export default function ProjectSection() {
  return (
    <section id="work" className="section">
      <div className="container-main w-full">
        <div className="flex items-end justify-between gap-8">
          <div>
            <span className="eyebrow">03 / Selected Work</span>
            <h2 className="work-title mt-[clamp(40px,6vh,80px)]">
              Things I&apos;ve built.
            </h2>
          </div>

          <span className="eyebrow mb-2 text-white/35">
            {String(projects.length).padStart(2, "0")} Projects
          </span>
        </div>

        <div className="mt-[clamp(70px,10vh,140px)] project-list">
          {projects.map((project) => (
            <article
              key={project.number}
              className="project-card group border-t border-white/10 py-[clamp(50px,6vw,90px)]"
            >
              <div className="grid gap-8 md:grid-cols-[64px_1fr] lg:grid-cols-[80px_0.8fr_1.4fr_150px] lg:gap-8">
                <div>
                  <span className="eyebrow text-white/35">
                    {project.number}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl font-medium tracking-[-0.045em] text-white md:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-white/35">
                    {project.category}
                  </p>
                </div>

                <div className="mt-2 md:col-start-2 md:mt-4 lg:col-start-auto lg:mt-0">
                  <p className="max-w-2xl text-base leading-7 tracking-[-0.015em] text-white/55 md:text-lg">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/40"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex flex-col items-start gap-4 md:col-start-2 md:mt-5 lg:col-start-auto lg:mt-0 lg:items-stretch">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-white/30 lg:text-right">
                    {project.status}
                  </span>

                  {(project.live || project.github) && (
                    <div className="flex flex-wrap gap-2 lg:flex-col">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="action-button action-button--compact"
                        >
                          Live <span aria-hidden="true">↗</span>
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="action-button action-button--compact"
                        >
                          GitHub <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

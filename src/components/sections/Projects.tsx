import Reveal from "@/components/ui/Reveal";
import { PROJECTS } from "@/data/content";

export default function Projects() {
  const featuredProject = PROJECTS.find((project) => project.featured);
  const secondaryProjects = PROJECTS.filter((project) => !project.featured);

  return (
    <section id="proyectos" className="section-block">
      <div className="container-editorial">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">02 / Proyectos y prototipos</span>
            <h2 className="section-title">
              Trabajo real y demostraciones{" "}
              <span>presentadas con transparencia.</span>
            </h2>
            <p className="section-intro">
              Aquí reúno un proyecto web comercial de demostración junto con
              proyectos académicos y prototipos donde aplico desarrollo web,
              automatización y lógica de ingeniería.
            </p>
          </div>
        </Reveal>

        {featuredProject && (
          <Reveal>
            <article className="project-featured">
              <div className="project-featured-main">
                <div className="project-meta-row">
                  <span className="project-number">
                    {featuredProject.number} · DESTACADO
                  </span>
                  <span className="project-status">
                    {featuredProject.status}
                  </span>
                </div>

                <span className="project-category">
                  {featuredProject.category}
                </span>

                <h3>{featuredProject.title}</h3>

                <p className="project-summary">{featuredProject.summary}</p>

                <ul
                  className="project-tags"
                  aria-label={`Tecnologías de ${featuredProject.title}`}
                >
                  {featuredProject.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>

              <div className="project-featured-side">
                <div>
                  <h4 className="project-approach-label">Enfoque del proyecto</h4>
                  <p className="project-approach">{featuredProject.approach}</p>
                </div>

                {featuredProject.honestyNote && (
                  <p className="project-note">{featuredProject.honestyNote}</p>
                )}

                <div className="project-links">
                  {featuredProject.demoUrl && (
                    <a
                      href={featuredProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary btn-compact"
                    >
                      Ver demostración <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {featuredProject.repoUrl && (
                    <a
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-cta"
                    >
                      <span>Ver repositorio en GitHub</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        )}

        <div className="projects-secondary-grid">
          {secondaryProjects.map((project) => (
            <Reveal key={project.slug}>
              <article className="project-item-card">
                <div className="project-meta-row">
                  <span className="project-number">{project.number}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <span className="project-category">{project.category}</span>

                <h3>{project.title}</h3>

                <p className="project-summary">{project.summary}</p>

                <div className="project-item-footer">
                  <ul
                    className="project-tags"
                    aria-label={`Tecnologías de ${project.title}`}
                  >
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  {(project.demoUrl || project.repoUrl) && (
                    <div className="project-links">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-cta"
                        >
                          <span>Demo</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-cta"
                        >
                          <span>Repositorio</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="projects-disclaimer">
          Ninguno de estos proyectos se presenta como un contrato comercial
          cerrado ni como caso con métricas de clientes ficticias.
        </p>
      </div>
    </section>
  );
}

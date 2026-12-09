
const projects = [
  {
    number: "01",
    category: "EMBEDDED SYSTEMS · ACADEMIC PROJECT",
    title: "Smart Glove",
    description:
      "Prototipo basado en ESP32 y el sensor MPU6050 para obtener datos de movimiento mediante acelerómetro y giroscopio. Proyecto enfocado en la integración de hardware y software.",
    technologies: ["ESP32", "C++", "MPU6050", "Arduino IDE"],
    status: "En desarrollo",
  },
  {
    number: "02",
    category: "SOFTWARE · CAD · ENGINEERING",
    title: "Proyecto geométrico SCT",
    description:
      "Herramienta desarrollada en Python para procesar puntos topográficos, generar una triangulación TIN y producir un archivo DXF con información geométrica del proyecto.",
    technologies: ["Python", "NumPy", "SciPy", "Shapely", "ezdxf"],
    status: "Prototipo funcional",
  },
  {
    number: "03",
    category: "WEB DEVELOPMENT · ACADEMIC PROJECT",
    title: "Sistema QR para separación de residuos",
    description:
      "Propuesta de solución digital para facilitar la identificación y clasificación de residuos dentro de las instalaciones universitarias mediante códigos QR.",
    technologies: ["Desarrollo web", "Códigos QR", "Diseño de software"],
    status: "Proyecto académico",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="projects section-container">
      <div className="section-heading">
        <span className="section-label">03 / PROYECTOS</span>

        <h2>
          Ideas convertidas
          <span> en soluciones.</span>
        </h2>

        <p className="projects-intro">
          Algunos de los proyectos académicos y personales en los que
          he aplicado mis conocimientos de programación, desarrollo
          de software e integración tecnológica.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <span className="project-category">
              {project.category}
            </span>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

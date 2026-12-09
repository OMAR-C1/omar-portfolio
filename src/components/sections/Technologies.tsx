
const technologyGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Desarrollo de interfaces y aplicaciones web.",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    number: "02",
    title: "Backend & Programming",
    description: "Fundamentos de programación y lógica de software.",
    technologies: ["Python", "Java", "C++", "Node.js"],
  },
  {
    number: "03",
    title: "Tools & Environment",
    description: "Herramientas para desarrollar y gestionar proyectos.",
    technologies: ["Git", "GitHub", "Linux", "VS Code"],
  },
  {
    number: "04",
    title: "Artificial Intelligence",
    description: "Exploración de herramientas y aplicaciones de IA.",
    technologies: ["Python", "LLMs", "AI Integration"],
  },
];

export default function Technologies() {
  return (
    <section id="tecnologias" className="technologies section-container">
      <div className="section-heading">
        <span className="section-label">02 / TECNOLOGÍAS</span>

        <h2>
          Herramientas para
          <span> construir soluciones.</span>
        </h2>

        <p className="technologies-intro">
          Tecnologías y herramientas que utilizo, estudio y exploro
          continuamente para desarrollar mis habilidades como
          ingeniero de software.
        </p>
      </div>

      <div className="technology-grid">
        {technologyGroups.map((group) => (
          <article className="technology-card" key={group.number}>
            <span className="technology-number">{group.number}</span>

            <h3>{group.title}</h3>

            <p>{group.description}</p>

            <div className="technology-tags">
              {group.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

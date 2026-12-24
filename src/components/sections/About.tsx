import Reveal from "@/components/ui/Reveal";
import { ABOUT_FACTS, STACK_GROUPS } from "@/data/content";
import { SITE } from "@/lib/site";

export default function About() {
  return (
    <section id="sobre-mi" className="section-block">
      <div className="container-editorial">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">04 / Sobre mí</span>
            <h2 className="section-title">
              Trabajo directo, código limpio{" "}
              <span>y enfoque en resolver necesidades reales.</span>
            </h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-prose">
            <p>
              Soy {SITE.person}, estudiante de Ingeniería en Desarrollo de
              Software y desarrollador web radicado en {SITE.location}.
            </p>
            <p>
              Me enfoco en construir sitios web bien estructurados, fáciles de
              leer en celular y sin adornos innecesarios. Prefiero explicar cada
              decisión en lenguaje claro para que sepas exactamente qué estás
              obteniendo y cómo aprovecharlo en tu negocio.
            </p>
            <p>
              Al trabajar conmigo hablas directamente con quien diseña y
              programa tu página, desde la primera consulta por WhatsApp hasta
              su publicación.
            </p>
          </Reveal>

          <Reveal>
            <dl className="about-facts">
              {ABOUT_FACTS.map((fact) => (
                <div key={fact.label} className="about-fact-row">
                  <dt className="about-fact-label">{fact.label}</dt>
                  <dd className="about-fact-value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal>
          <div
            className="stack-compact"
            aria-label="Tecnologías y herramientas"
          >
            {STACK_GROUPS.map((group) => (
              <div key={group.label} className="stack-group">
                <h3>{group.label}</h3>
                <p>{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

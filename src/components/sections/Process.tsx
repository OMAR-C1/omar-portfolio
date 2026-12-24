import Reveal from "@/components/ui/Reveal";
import { PROCESS_STEPS } from "@/data/content";

export default function Process() {
  return (
    <section id="proceso" className="section-block">
      <div className="container-editorial">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">03 / Proceso</span>
            <h2 className="section-title">
              Un flujo claro de principio a fin{" "}
              <span>para que sepas qué esperar en cada etapa.</span>
            </h2>
          </div>
        </Reveal>

        <ol className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number}>
              <Reveal className="process-step">
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

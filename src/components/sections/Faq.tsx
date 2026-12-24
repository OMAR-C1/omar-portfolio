import Reveal from "@/components/ui/Reveal";
import { FAQ_ITEMS } from "@/data/content";

export default function Faq() {
  return (
    <section id="faq" className="section-block">
      <div className="container-editorial">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">05 / Preguntas frecuentes</span>
            <h2 className="section-title">
              Dudas comunes{" "}
              <span>antes de solicitar una cotización.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="faq-list">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="faq-item">
                <summary className="faq-summary">
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

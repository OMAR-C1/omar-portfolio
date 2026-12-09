
export default function About() {
  return (
    <section id="sobre-mi" className="about section-container">
      <div className="section-heading">
        <span className="section-label">01 / SOBRE MÍ</span>
        <h2>
          Desarrollo con curiosidad,
          <span> construyo con propósito.</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-description">
          <p>
            Soy estudiante de Ingeniería en Desarrollo de Software,
            interesado en construir soluciones tecnológicas que
            resuelvan problemas reales.
          </p>

          <p>
            Actualmente estoy fortaleciendo mis conocimientos en
            desarrollo web, programación y herramientas de inteligencia
            artificial. Me interesa comprender cómo funciona cada
            tecnología y cómo integrarla en proyectos útiles.
          </p>

          <p>
            Mi objetivo es desarrollarme como ingeniero de software,
            construir aplicaciones completas y especializarme
            progresivamente en inteligencia artificial.
          </p>
        </div>

        <div className="about-details">
          <article className="about-card">
            <span>01</span>
            <h3>Formación</h3>
            <p>Ingeniería en Desarrollo de Software</p>
          </article>

          <article className="about-card">
            <span>02</span>
            <h3>Enfoque</h3>
            <p>Full-Stack Development & Artificial Intelligence</p>
          </article>

          <article className="about-card">
            <span>03</span>
            <h3>Objetivo</h3>
            <p>Crear software funcional, escalable y bien diseñado.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <div className="hero-label">
          <span className="availability-indicator" />
          DESARROLLADOR DE SOFTWARE EN FORMACIÓN
        </div>

        <h1>
          Construyendo soluciones digitales con{" "}
          <span>tecnología y propósito.</span>
        </h1>

        <p className="hero-description">
          Soy estudiante de Ingeniería en Desarrollo de Software,
          enfocado en el desarrollo Full-Stack y la integración de
          Inteligencia Artificial para crear aplicaciones útiles,
          funcionales y bien diseñadas.
        </p>

        <div className="hero-actions">
          <a href="#proyectos" className="button-primary">
            Explorar proyectos <span>↗</span>
          </a>

          <a href="#contacto" className="button-secondary">
            Contactar
          </a>
        </div>

        <div className="hero-technologies">
          <span>EXPLORANDO Y CONSTRUYENDO CON</span>
          <p>React · Next.js · TypeScript · Python · Java</p>
        </div>
      </div>

      <div className="hero-index" aria-hidden="true">
        <span>01</span>
        <span className="hero-index-line" />
        <span>05</span>
      </div>
    </section>
  );
}

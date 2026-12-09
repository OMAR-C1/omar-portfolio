
const email = "omar.dougray@gmail.com";

export default function Contact() {
  return (
    <section id="contacto" className="contact section-container">
      <div className="contact-content">
        <span className="section-label">04 / CONTACTO</span>

        <h2>
          ¿Tienes un proyecto
          <span> en mente?</span>
        </h2>

        <p className="contact-description">
          Estoy abierto a oportunidades profesionales, colaboraciones
          y proyectos relacionados con el desarrollo de software y
          la tecnología.
        </p>

        <a
          href={`mailto:${email}?subject=Contacto%20profesional`}
          className="button-primary contact-button"
        >
          Hablemos <span>↗</span>
        </a>

        <div className="contact-email">
          <span>EMAIL</span>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
    </section>
  );
}

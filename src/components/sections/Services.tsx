import Reveal from "@/components/ui/Reveal";
import { SERVICES } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/site";

export default function Services() {
  return (
    <section id="servicios" className="section-block">
      <div className="container-editorial">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">01 / Servicios</span>
            <h2 className="section-title">
              Soluciones web concretas{" "}
              <span>para pequeños negocios y emprendimientos.</span>
            </h2>
            <p className="section-intro">
              Sin paquetes inflados ni tecnicismos innecesarios. Cada sitio se
              estructura alrededor de lo que tu cliente necesita ver para
              confiar y escribirte.
            </p>
          </div>
        </Reveal>

        <div className="services-list">
          {SERVICES.map((service) => (
            <Reveal key={service.id}>
              <article className="service-row">
                <span className="service-index">{service.number}</span>

                <div className="service-heading">
                  <h3>{service.title}</h3>
                  <p className="service-ideal">Ideal para: {service.idealFor}</p>
                </div>

                <div className="service-body">
                  <p>{service.summary}</p>
                  <ul
                    className="service-deliverables"
                    aria-label={`Incluye en ${service.title}`}
                  >
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="service-action">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-cta"
                    aria-label={`Cotizar ${service.title} por WhatsApp`}
                  >
                    <span>Cotizar</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

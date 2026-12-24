import { HERO_HIGHLIGHTS } from "@/data/content";
import { SITE, buildWhatsAppUrl } from "@/lib/site";

export default function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="container-editorial hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>{SITE.locationShort} · Desarrollo Web</span>
          </div>

          <h1 className="hero-title">
            Sitios web claros y profesionales{" "}
            <span>para negocios que quieren recibir clientes.</span>
          </h1>

          <p className="hero-subtitle">
            Soy {SITE.person}. Diseño y desarrollo páginas web rápidas,
            adaptadas a celular y pensadas para que pequeños negocios y
            emprendimientos en {SITE.locationShort} presenten sus servicios con
            confianza y reciban solicitudes directas por WhatsApp.
          </p>

          <div className="hero-actions">
            <a
              href={buildWhatsAppUrl(
                "Hola Omar, vi tu sitio web y me interesa cotizar una página para mi negocio.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Cotizar por WhatsApp <span aria-hidden="true">↗</span>
            </a>

            <a href="#servicios" className="btn-secondary">
              Ver servicios
            </a>
          </div>
        </div>

        <ul className="hero-highlights" aria-label="Características del servicio">
          {HERO_HIGHLIGHTS.map((item) => (
            <li key={item.index} className="hero-highlight">
              <span className="hero-highlight-index">{item.index}</span>
              <span className="hero-highlight-label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

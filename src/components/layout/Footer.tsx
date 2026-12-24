import { NAV_ITEMS } from "@/data/content";
import { SITE, buildMailtoUrl, buildWhatsAppUrl } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-editorial">
        <div className="footer-grid">
          <div>
            <a href="#inicio" className="brand-mark">
              {SITE.shortBrand}
              <span aria-hidden="true">.</span>
            </a>
            <p className="footer-brand-desc">
              Desarrollo web claro, rápido y adaptado a celular para pequeños
              negocios y emprendimientos en {SITE.locationShort}.
            </p>
          </div>

          <div>
            <h2 className="footer-col-title">Navegación</h2>
            <ul className="footer-list">
              <li>
                <a href="#inicio">Inicio</a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href="#contacto">Cotizar</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Contacto</h2>
            <ul className="footer-list">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp · {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={buildMailtoUrl()}>{SITE.email}</a>
              </li>
              <li>
                <span>{SITE.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {SITE.copyrightYear} {SITE.brand}. Todos los derechos reservados.
          </span>
          <span>{SITE.locationShort}</span>
        </div>
      </div>
    </footer>
  );
}

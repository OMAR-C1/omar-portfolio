import QuoteBuilder from "@/components/ui/QuoteBuilder";
import Reveal from "@/components/ui/Reveal";
import { SITE, buildMailtoUrl, buildWhatsAppUrl } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contacto" className="section-block">
      <div className="container-editorial contact-grid">
        <Reveal>
          <span className="eyebrow">06 / Contacto y cotización</span>
          <h2 className="section-title" style={{ marginTop: "20px" }}>
            Cuéntame sobre tu negocio{" "}
            <span>y te envío una propuesta clara.</span>
          </h2>
          <p className="section-intro" style={{ marginTop: "20px" }}>
            El canal más rápido para cotizar o resolver dudas es WhatsApp.
            También puedes escribirme por correo si prefieres detallar tu
            proyecto por ese medio.
          </p>

          <dl className="contact-channels">
            <div className="contact-channel-row">
              <dt className="contact-channel-label">WhatsApp (principal)</dt>
              <dd>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-value"
                >
                  {SITE.whatsappDisplay} <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>

            <div className="contact-channel-row">
              <dt className="contact-channel-label">Correo secundario</dt>
              <dd>
                <a
                  href={buildMailtoUrl()}
                  className="contact-channel-value"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>

            <div className="contact-channel-row">
              <dt className="contact-channel-label">Ubicación</dt>
              <dd className="contact-channel-value">{SITE.location}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal>
          <QuoteBuilder />
        </Reveal>
      </div>
    </section>
  );
}

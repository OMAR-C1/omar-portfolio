"use client";

import { useMemo, useState } from "react";
import { QUOTE_EXTRAS, QUOTE_SERVICE_OPTIONS } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/site";

export default function QuoteBuilder() {
  const [service, setService] = useState<string>(QUOTE_SERVICE_OPTIONS[1]);
  const [business, setBusiness] = useState("");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([
    QUOTE_EXTRAS[0],
  ]);
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleExtra = (item: string) => {
    setSelectedExtras((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const message = useMemo(() => {
    const lines = [
      "Hola Omar, vi tu sitio web y me gustaría solicitar una cotización.",
      "",
      `• Servicio de interés: ${service}`,
    ];

    const trimmedBusiness = business.trim();
    if (trimmedBusiness) {
      lines.push(`• Negocio / giro: ${trimmedBusiness}`);
    }

    if (selectedExtras.length > 0) {
      lines.push(`• Me gustaría incluir: ${selectedExtras.join(", ")}`);
    }

    const trimmedDetails = details.trim();
    if (trimmedDetails) {
      lines.push(`• Detalles adicionales: ${trimmedDetails}`);
    }

    lines.push("", "Ubicación: La Paz, BCS. Gracias.");
    return lines.join("\n");
  }, [business, details, selectedExtras, service]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(message), [message]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="quote-card">
      <div className="quote-card-header">
        <h3>Genera tu mensaje de cotización</h3>
        <p>
          Selecciona lo que necesitas y te llevo directo a WhatsApp con el
          mensaje listo. Puedes editarlo antes de enviarlo.
        </p>
      </div>

      <form
        className="quote-form"
        onSubmit={(event) => {
          event.preventDefault();
          window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        }}
      >
        <div className="form-field">
          <label htmlFor="quote-service" className="form-label">
            ¿Qué necesitas construir?
          </label>
          <select
            id="quote-service"
            className="form-control"
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            {QUOTE_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="quote-business" className="form-label">
            Nombre o giro de tu negocio (opcional)
          </label>
          <input
            id="quote-business"
            type="text"
            className="form-control"
            maxLength={80}
            placeholder="Ej. Cafetería, taller mecánico, consultorio..."
            value={business}
            onChange={(event) => setBusiness(event.target.value)}
          />
        </div>

        <fieldset className="extras-fieldset">
          <legend className="form-label">Elementos útiles (opcional)</legend>
          <div className="extras-grid">
            {QUOTE_EXTRAS.map((extra) => {
              const checked = selectedExtras.includes(extra);
              return (
                <label
                  key={extra}
                  className={`extra-option ${checked ? "is-checked" : ""}`.trim()}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleExtra(extra)}
                  />
                  <span>{extra}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="form-field">
          <label htmlFor="quote-details" className="form-label">
            Algo más que quieras contarme (opcional)
          </label>
          <textarea
            id="quote-details"
            className="form-control"
            maxLength={320}
            placeholder="Ej. Ya tengo logotipo e Instagram, busco algo sencillo para empezar..."
            value={details}
            onChange={(event) => setDetails(event.target.value)}
          />
        </div>

        <div className="quote-preview" aria-label="Vista previa del mensaje">
          <span className="quote-preview-label">Vista previa en WhatsApp</span>
          <p>{message}</p>
        </div>

        <div className="quote-actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Enviar por WhatsApp <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            className="btn-secondary"
            onClick={handleCopy}
          >
            {copied ? "Mensaje copiado" : "Copiar mensaje"}
          </button>
        </div>

        <span className="sr-only-live" aria-live="polite">
          {copied ? "El mensaje de cotización se copió al portapapeles." : ""}
        </span>
      </form>
    </div>
  );
}

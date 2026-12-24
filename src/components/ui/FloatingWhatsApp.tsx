"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/site";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl(
        "Hola Omar, estoy viendo tu sitio web desde mi celular y me gustaría cotizar.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      className={`floating-wa ${visible ? "is-visible" : ""}`.trim()}
      aria-label="Cotizar por WhatsApp (se abre en una pestaña nueva)"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span>Cotizar por WhatsApp</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

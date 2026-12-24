"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/content";
import { SITE, buildWhatsAppUrl } from "@/lib/site";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container-editorial navbar-inner">
          <a
            href="#inicio"
            className="brand-mark"
            onClick={closeMenu}
            aria-label={`${SITE.brand} — Volver al inicio`}
          >
            {SITE.shortBrand}
            <span aria-hidden="true">.</span>
          </a>

          <nav className="nav-desktop" aria-label="Navegación principal">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a href="#contacto" className="btn-primary btn-compact">
              Cotizar <span aria-hidden="true">↗</span>
            </a>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <>
          <div
            className="mobile-menu-backdrop"
            aria-hidden="true"
            onClick={closeMenu}
          />
          <nav
            id="menu-movil"
            className="mobile-menu-panel"
            aria-label="Navegación móvil"
          >
            <ul className="mobile-menu-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeMenu}>
                    <span>{item.label}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mobile-menu-actions">
              <a
                href={buildWhatsAppUrl(
                  "Hola Omar, vi tu sitio web y me gustaría cotizar una página para mi negocio.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                onClick={closeMenu}
              >
                Cotizar por WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#contacto"
                className="btn-secondary"
                onClick={closeMenu}
              >
                Armar mensaje de cotización
              </a>
            </div>

            <p className="mobile-menu-meta">
              {SITE.locationShort} · WhatsApp {SITE.whatsappDisplay}
            </p>
          </nav>
        </>
      )}
    </>
  );
}

export const SITE_URL = "https://omar-portfolio-seven-zeta.vercel.app";

export const SITE = {
  brand: "Omar Castañeda — Desarrollo Web",
  shortBrand: "OMAR CASTAÑEDA",
  person: "Omar Castañeda",
  role: "Desarrollador web en La Paz, Baja California Sur",
  location: "La Paz, Baja California Sur, México",
  locationShort: "La Paz, BCS",
  email: "omar.dougray@gmail.com",
  whatsappNumber: "526121550001",
  whatsappDisplay: "612 155 0001",
  whatsappBaseUrl: "https://wa.me/526121550001",
  googleVerification: "sKz6i4h8pv_Rlxabw1_LHBkESWl9Gk_uRNQlvREiBvU",
  copyrightYear: new Date().getFullYear(),
  lastUpdated: new Date(),
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hola Omar, vi tu sitio web y me gustaría cotizar una página para mi negocio.";

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const url = new URL(SITE.whatsappBaseUrl);
  url.searchParams.set("text", message.trim());
  return url.toString();
}

export function buildMailtoUrl(subject: string = "Solicitud de cotización web"): string {
  const params = new URLSearchParams({ subject });
  return `mailto:${SITE.email}?${params.toString()}`;
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SERVICES } from "@/data/content";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE.person,
      url: SITE_URL,
      email: SITE.email,
      telephone: `+${SITE.whatsappNumber}`,
      jobTitle: "Estudiante de Ingeniería en Desarrollo de Software y desarrollador web",
      description:
        "Desarrollador web en La Paz, Baja California Sur, enfocado en sitios claros, rápidos y adaptados a celular para pequeños negocios y emprendimientos.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "La Paz",
        addressRegion: "Baja California Sur",
        addressCountry: "MX",
      },
      knowsAbout: [
        "Desarrollo web",
        "Diseño responsivo",
        "Landing pages",
        "SEO local",
        "Next.js",
        "React",
        "TypeScript",
        "Python",
      ],
    },
    ...SERVICES.map((service) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/#service-${service.id}`,
      name: service.title,
      description: service.summary,
      provider: {
        "@id": `${SITE_URL}/#person`,
      },
      areaServed: {
        "@type": "City",
        name: SITE.location,
      },
    })),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.brand,
      description:
        "Sitio oficial de Omar Castañeda — Desarrollo Web para negocios y emprendimientos en La Paz, BCS.",
      inLanguage: "es-MX",
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.brand} | La Paz, BCS`,
    template: `%s | ${SITE.person}`,
  },
  description:
    "Desarrollo web profesional para pequeños negocios y emprendimientos en La Paz, Baja California Sur. Sitios rápidos, adaptados a celular y listos para cotizar por WhatsApp.",
  applicationName: SITE.brand,
  authors: [{ name: SITE.person }],
  creator: SITE.person,
  publisher: SITE.person,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Omar Castañeda",
    "Omar Castañeda Desarrollo Web",
    "desarrollo web La Paz BCS",
    "páginas web La Paz Baja California Sur",
    "diseño web para negocios La Paz",
    "landing page La Paz",
    "menú digital QR La Paz",
    "desarrollador web La Paz",
  ],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: SITE.googleVerification,
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE_URL,
    title: `${SITE.brand} | La Paz, BCS`,
    description:
      "Sitios web claros, rápidos y adaptados a celular para negocios y emprendimientos en La Paz, Baja California Sur.",
    siteName: SITE.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand} | La Paz, BCS`,
    description:
      "Desarrollo web profesional para negocios locales en La Paz, BCS. Cotiza directo por WhatsApp.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}

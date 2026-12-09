
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = "https://omar-portfolio-seven-zeta.vercel.app";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Omar CM",
      url: siteUrl,
      jobTitle: "Estudiante de Ingeniería en Desarrollo de Software",
      description:
        "Estudiante de Ingeniería en Desarrollo de Software enfocado en desarrollo Full-Stack, tecnologías web e inteligencia artificial.",
      knowsAbout: [
        "Desarrollo web",
        "Desarrollo Full-Stack",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Python",
        "Inteligencia artificial",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Omar CM Portfolio",
      description:
        "Portafolio profesional de Omar CM, estudiante de Ingeniería en Desarrollo de Software.",
      inLanguage: "es-MX",
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Omar CM | Software Developer",
    template: "%s | Omar CM",
  },

  description:
    "Portafolio de Omar CM, estudiante de Ingeniería en Desarrollo de Software enfocado en desarrollo Full-Stack, tecnologías web e inteligencia artificial.",

  applicationName: "Omar CM Portfolio",

  authors: [{ name: "Omar CM" }],
  creator: "Omar CM",
  publisher: "Omar CM",

  keywords: [
    "Omar CM",
    "Software Developer",
    "Desarrollo de Software",
    "Full-Stack Development",
    "Next.js",
    "React",
    "TypeScript",
    "Artificial Intelligence",
  ],

  robots: {
    index: true,
    follow: true,
  },

  verification: {
  google: "sKz6i4h8pv_Rlxabw1_LHBkESWl9Gk_uRNQlvREiBvU",
},

  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "Omar CM | Software Developer",
    description:
      "Estudiante de Ingeniería en Desarrollo de Software enfocado en desarrollo Full-Stack e inteligencia artificial.",
    siteName: "Omar CM Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Omar CM | Software Developer",
    description:
      "Portafolio profesional de desarrollo de software, tecnologías web e inteligencia artificial.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): import("react").JSX.Element {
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

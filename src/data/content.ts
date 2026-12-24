export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  whatsappMessage: string;
}

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  category: string;
  status: string;
  honestyNote?: string;
  summary: string;
  approach: string;
  technologies: string[];
  featured?: boolean;
  repoUrl?: string;
  demoUrl?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "FAQ", href: "#faq" },
];

export const HERO_HIGHLIGHTS = [
  { index: "01", label: "Diseño adaptado a celular" },
  { index: "02", label: "Contacto directo a WhatsApp" },
  { index: "03", label: "Trato directo en La Paz, BCS" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    id: "landing-page",
    title: "Landing pages para captación",
    summary:
      "Una página enfocada en un solo objetivo: presentar claramente tu oferta, resolver dudas frecuentes y llevar al visitante directo a escribirte por WhatsApp.",
    idealFor: "Servicios profesionales, promociones, citas, reservas y emprendimientos.",
    deliverables: ["Estructura orientada a consulta", "Botones directos de WhatsApp", "Optimización móvil"],
    whatsappMessage:
      "Hola Omar, me interesa cotizar una landing page para captar clientes por WhatsApp.",
  },
  {
    number: "02",
    id: "sitio-negocio",
    title: "Sitios web para negocios locales",
    summary:
      "Presencia profesional para que tus clientes encuentren qué ofreces, horarios, ubicación y medios de contacto sin depender únicamente de redes sociales.",
    idealFor: "Comercios, cafeterías, talleres, consultorios y negocios en La Paz, BCS.",
    deliverables: ["Secciones claras de servicios", "SEO local base", "Información de ubicación y contacto"],
    whatsappMessage:
      "Hola Omar, me interesa cotizar un sitio web profesional para mi negocio local.",
  },
  {
    number: "03",
    id: "catalogo-qr",
    title: "Menús y catálogos con QR",
    summary:
      "Experiencias ligeras pensadas para abrirse en segundos desde cualquier teléfono mediante un código QR, sin descargas ni archivos PDF incómodos.",
    idealFor: "Negocios de alimentos, tiendas locales y puntos de atención presencial.",
    deliverables: ["Lectura ágil en celular", "Categorías organizadas", "Código QR listo para imprimir"],
    whatsappMessage:
      "Hola Omar, me interesa cotizar un menú o catálogo digital con código QR.",
  },
  {
    number: "04",
    id: "rediseno-optimizacion",
    title: "Rediseño y optimización móvil",
    summary:
      "Si ya tienes un sitio pero se ve anticuado, carga lento o cuesta usarlo en celular, lo reorganizo para mejorar claridad, velocidad y contacto.",
    idealFor: "Negocios con página existente que necesitan actualizar su imagen digital.",
    deliverables: ["Auditoría visual y técnica", "Mejora de accesibilidad y legibilidad", "Ajustes de SEO técnico"],
    whatsappMessage:
      "Hola Omar, ya tengo un sitio web y me interesa cotizar un rediseño y optimización móvil.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    slug: "dulces-y-semillas-los-peques",
    title: "Dulces y semillas Los Peques",
    category: "DESARROLLO WEB · PROYECTO DE DEMOSTRACIÓN",
    status: "Demostración comercial",
    honestyNote:
      "Sitio web comercial desarrollado como proyecto de demostración para un negocio real. No representa un contrato pagado, aprobación del negocio ni resultados comerciales confirmados.",
    summary:
      "Propuesta de sitio web comercial orientada a mostrar la identidad y oferta de un negocio local con navegación clara, estética limpia y experiencia adaptada a dispositivos móviles.",
    approach:
      "Enfoque en estructura comercial legible, jerarquía de contenido para consultas rápidas desde celular y base técnica moderna lista para evolucionar según las necesidades reales del negocio.",
    technologies: ["Desarrollo web", "Diseño responsivo", "UX comercial"],
    featured: true,
    repoUrl: "https://github.com/OMAR-C1/dulces-y-semillas-los-peques",
  },
  {
    number: "02",
    slug: "sistema-qr-residuos",
    title: "Sistema QR para separación de residuos",
    category: "DESARROLLO WEB · PROYECTO ACADÉMICO",
    status: "Proyecto académico",
    summary:
      "Propuesta digital diseñada para facilitar la identificación y correcta clasificación de residuos dentro de instalaciones universitarias mediante códigos QR.",
    approach:
      "Flujo directo desde el escaneo en celular hasta la guía visual de separación, reduciendo fricción al consultar información en el momento.",
    technologies: ["Desarrollo web", "Códigos QR", "Diseño de software"],
  },
  {
    number: "03",
    slug: "proyecto-geometrico-sct",
    title: "Proyecto geométrico SCT",
    category: "SOFTWARE · CAD · INGENIERÍA",
    status: "Prototipo funcional",
    summary:
      "Herramienta desarrollada en Python para procesar puntos topográficos, generar una triangulación TIN y producir un archivo DXF con información geométrica.",
    approach:
      "Automatización de cálculos geométricos repetitivos y generación estructurada de entregables compatibles con flujo CAD.",
    technologies: ["Python", "NumPy", "SciPy", "Shapely", "ezdxf"],
  },
  {
    number: "04",
    slug: "smart-glove",
    title: "Smart Glove",
    category: "SISTEMAS EMBEBIDOS · PROYECTO ACADÉMICO",
    status: "En desarrollo",
    summary:
      "Prototipo basado en ESP32 y el sensor MPU6050 para capturar datos de movimiento mediante acelerómetro y giroscopio.",
    approach:
      "Integración de hardware y software para lectura confiable de sensores y procesamiento de señales en tiempo real.",
    technologies: ["ESP32", "C++", "MPU6050", "Arduino IDE"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Conversación inicial",
    description:
      "Me escribes por WhatsApp y platicamos brevemente qué hace tu negocio, qué necesitas mostrar y qué objetivo buscas con el sitio.",
  },
  {
    number: "02",
    title: "Propuesta y alcance",
    description:
      "Te comparto una propuesta clara con secciones incluidas, tiempos estimados y cotización antes de comenzar a trabajar.",
  },
  {
    number: "03",
    title: "Diseño y desarrollo",
    description:
      "Construyo el sitio priorizando lectura en celular, velocidad y claridad visual. Revisas avances para ajustar detalles antes de publicar.",
  },
  {
    number: "04",
    title: "Publicación y entrega",
    description:
      "Dejamos el sitio funcionando en línea con tus enlaces de WhatsApp, metadatos de SEO local y recomendaciones básicas de uso.",
  },
];

export const ABOUT_FACTS = [
  { label: "UBICACIÓN", value: "La Paz, Baja California Sur, México" },
  { label: "FORMACIÓN", value: "Ingeniería en Desarrollo de Software" },
  { label: "MODALIDAD", value: "Trato directo con quien desarrolla tu sitio" },
  { label: "CANAL PRINCIPAL", value: "WhatsApp · 612 155 0001" },
] as const;

export const STACK_GROUPS: StackGroup[] = [
  {
    label: "Interfaces web",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    label: "Programación y automatización",
    items: ["Python", "Node.js", "Java", "C++"],
  },
  {
    label: "Entorno y flujo de trabajo",
    items: ["Git", "GitHub", "Linux", "VS Code"],
  },
  {
    label: "Exploración técnica",
    items: ["LLMs", "Integración de IA", "Códigos QR"],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Cómo funciona la cotización y cuánto cuesta una página web?",
    answer:
      "No manejo una tarifa única porque cada negocio necesita un alcance distinto. Escríbeme por WhatsApp con el tipo de sitio que buscas y te envío una cotización clara y por escrito según las secciones y funciones necesarias, sin compromiso.",
  },
  {
    question: "¿Cuánto tiempo tarda en estar listo un sitio web?",
    answer:
      "Depende del tamaño del proyecto y de qué tan pronto contemos con la información del negocio (nombre, servicios, fotos o datos de contacto). En la propuesta inicial definimos un calendario realista por etapas.",
  },
  {
    question: "¿Qué necesito tener listo para empezar?",
    answer:
      "Con una descripción básica de tu negocio, tus servicios principales, horarios, ubicación y tu número de WhatsApp podemos arrancar. Si aún no tienes textos pulidos o estructura definida, te ayudo a organizarlos.",
  },
  {
    question: "¿El sitio se verá bien en celular y llevará botón de WhatsApp?",
    answer:
      "Sí. Diseño y desarrollo primero pensando en pantallas de teléfono, que es desde donde la mayoría de los clientes locales consultan un negocio, e integro accesos directos a tu WhatsApp con mensajes prellenados.",
  },
  {
    question: "¿Incluye dominio, hospedaje y aparición en Google?",
    answer:
      "Configuro las bases de SEO técnico y local (títulos, descripciones, datos estructurados y mapa del sitio) para que Google pueda indexar tu página correctamente. El costo de un dominio propio y hospedaje se define contigo con total transparencia según tus necesidades; el posicionamiento orgánico depende del tiempo y la competencia local.",
  },
  {
    question: "¿Puedo solicitar cambios o agregar secciones más adelante?",
    answer:
      "Sí. El código queda organizado y documentado para poder actualizar textos, añadir nuevos servicios, integrar enlaces o sumar funciones conforme tu negocio crezca.",
  },
];

export const QUOTE_SERVICE_OPTIONS = [
  "Landing page para captación",
  "Sitio web para negocio local",
  "Menú o catálogo con QR",
  "Rediseño y optimización móvil",
  "Otro proyecto web",
] as const;

export const QUOTE_EXTRAS = [
  "Botón directo a WhatsApp",
  "Ubicación y horarios",
  "Catálogo o menú de productos",
  "SEO local básico",
] as const;

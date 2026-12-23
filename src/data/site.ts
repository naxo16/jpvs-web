export const SITE = {
  name: 'JPVS Gasfiter',
  shortName: 'JPVS',
  legalName: 'JPVS - Servicio Garantizado',
  url: 'https://jpvs.cl',
  city: 'Cauquenes',
  region: 'Maule',
  regionFull: 'Región del Maule',
  country: 'CL',
  geo: { lat: -35.9671, lng: -72.3154 },
  phoneRaw: '+56975365503',
  phoneDisplay: '+56 9 7536 5503',
  whatsappNumber: '56975365503',
  hours: '09:00 a 17:00 (continuo)',
  defaultDescription:
    'JPVS Gasfiter en Cauquenes: gasfitería, soldadura, electricidad básica y construcción. Más de 6 años de experiencia, emergencias, fines de semana y boleta.',
  defaultKeywords:
    'gasfiter cauquenes, gasfiteria cauquenes, soldadura cauquenes, electricista cauquenes, construccion cauquenes, jpvs gasfiter, maestro cauquenes, gasfiter a domicilio cauquenes, reparaciones cauquenes, emergencias gasfiteria cauquenes',
  defaultImage: '/assets/JPVS.jpg',
  defaultImageAlt:
    'JPVS Gasfiter - Servicios garantizados de gasfitería, soldadura, electricidad y construcción en Cauquenes',
  social: {
    instagram: 'https://www.instagram.com/jpvs_gasfiter/',
    facebook: 'https://web.facebook.com/profile.php?id=100076836895135',
    facebookLocale: 'https://web.facebook.com/profile.php?id=100076836895135&locale=es_LA',
  },
} as const;

export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: 'Sobre Mí', href: '/#sobre-mi', sectionId: 'sobre-mi' },
  { label: 'Servicios', href: '/#servicios', sectionId: 'servicios' },
  { label: 'Metodología', href: '/#metodologia', sectionId: 'metodologia' },
  { label: 'Proyectos', href: '/#proyectos', sectionId: 'proyectos' },
  { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
  { label: 'Contacto', href: '/#contacto', sectionId: 'contacto' },
] as const;

export interface ServiceItem {
  slug: string;
  shortTitle: string;
  title: string;
  icon: string;
  summary: string;
  desc: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  image: string;
  webpSrcset: string;
  imageAlt: string;
  waText: string;
  tasks: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'gasfiteria',
    shortTitle: 'Gasfitería',
    title: 'Gasfitería',
    icon: 'plumbing',
    summary:
      'Reparación de filtraciones, instalación de sanitarios, destapes y mantención de redes de agua y gas.',
    desc: 'Soluciones integrales en redes de agua potable, alcantarillado y gas para hogares y locales en Cauquenes y sectores rurales cercanos.',
    seoTitle: 'Gasfitería en Cauquenes | JPVS Gasfiter a Domicilio',
    seoDescription:
      'Gasfiter a domicilio en Cauquenes: reparación de filtraciones, destapes, instalación de sanitarios y redes de agua y gas con boleta y garantía.',
    keywords:
      'gasfiter cauquenes, gasfiteria cauquenes, reparacion filtraciones cauquenes, destapes cauquenes, instalacion sanitarios cauquenes, gasfiter a domicilio cauquenes',
    image: '/assets/plumbing_repair_1783373752969.jpg',
    webpSrcset: '/assets/plumbing_repair-600.webp 600w, /assets/plumbing_repair-900.webp 900w',
    imageAlt: 'Renovación de cañerías de cobre realizada por JPVS Gasfiter en Cauquenes',
    waText: 'Hola JPVS, necesito cotizar un trabajo de Gasfitería en Cauquenes.',
    tasks: [
      'Detección y reparación de filtraciones en cañerías de cobre, PVC y PPR.',
      'Destape de desagües, lavamanos, lavaplatos, duchas y cámaras.',
      'Instalación y cambio de sanitarios, grifería, llaves de paso y flexibles.',
      'Mantención, instalación y revisión de redes de agua y gas domiciliarias.',
      'Atención de emergencias de gasfitería según disponibilidad en Cauquenes.',
    ],
  },
  {
    slug: 'soldadura',
    shortTitle: 'Soldadura',
    title: 'Soldadura',
    icon: 'hardware',
    summary:
      'Estructuras metálicas, rejas, portones, reparaciones industriales y domésticas con acabados precisos.',
    desc: 'Trabajos de soldadura estructural y doméstica en Cauquenes, con uniones resistentes, pulidas y listas para proteger tu propiedad.',
    seoTitle: 'Soldadura en Cauquenes | Rejas y Portones - JPVS',
    seoDescription:
      'Soldadura a domicilio en Cauquenes: fabricación y reparación de rejas, portones y estructuras metálicas con terminaciones limpias y garantía.',
    keywords:
      'soldadura cauquenes, soldador cauquenes, reparacion portones cauquenes, rejas metalicas cauquenes, estructuras metalicas cauquenes',
    image: '/assets/welding_repair_1783373761433.jpg',
    webpSrcset: '/assets/welding_repair-600.webp 600w, /assets/welding_repair-900.webp 900w',
    imageAlt: 'Reparación y soldadura de reja metálica en Cauquenes por JPVS',
    waText: 'Hola JPVS, necesito cotizar un trabajo de Soldadura en Cauquenes.',
    tasks: [
      'Reparación y refuerzo de portones de acceso, bisagras y cerraduras metálicas.',
      'Fabricación y reparación de rejas perimetrales y protecciones de ventanas.',
      'Armado de estructuras metálicas livianas, techumbres y cobertizos.',
      'Soldadura de piezas metálicas domésticas e industriales con acabado prolijo.',
      'Evaluación en terreno y presupuesto transparente antes de iniciar.',
    ],
  },
  {
    slug: 'electricidad',
    shortTitle: 'Electricidad',
    title: 'Electricidad Básica',
    icon: 'electric_bolt',
    summary:
      'Instalación de enchufes, luminarias, detección de cortes, cambio de automáticos y cableado seguro.',
    desc: 'Instalaciones y reparaciones eléctricas domiciliarias seguras y ordenadas para el correcto funcionamiento de tu hogar en Cauquenes.',
    seoTitle: 'Electricidad Básica en Cauquenes | JPVS Gasfiter',
    seoDescription:
      'Electricidad básica en Cauquenes: instalación de enchufes, interruptores, luminarias, detección de cortes y cambio de automáticos con garantía.',
    keywords:
      'electricista cauquenes, electricidad basica cauquenes, instalacion enchufes cauquenes, instalacion luminarias cauquenes, reparacion cortes luz cauquenes',
    image: '/assets/JPVS.jpg',
    webpSrcset: '',
    imageAlt: 'JPVS - Servicio de electricidad básica en Cauquenes',
    waText: 'Hola JPVS, necesito cotizar un trabajo de Electricidad Básica en Cauquenes.',
    tasks: [
      'Instalación y reemplazo de enchufes, interruptores y puntos de iluminación.',
      'Montaje de focos LED, lámparas interiores y luminarias exteriores.',
      'Detección y solución de cortes eléctricos y fallas en circuitos domésticos.',
      'Revisión y cambio de automáticos e interruptores diferenciales.',
      'Ordenamiento y reemplazo de cableado domiciliario con repuestos de calidad.',
    ],
  },
  {
    slug: 'construccion',
    shortTitle: 'Construcción',
    title: 'Construcción General',
    icon: 'home_repair_service',
    summary:
      'Ampliaciones, radieres, tabiquería, pintura y terminaciones con estándar profesional y limpieza.',
    desc: 'Ejecución de obras menores, remodelaciones y mantenciones generales en Cauquenes, cuidando los plazos acordados y la limpieza del espacio.',
    seoTitle: 'Construcción General en Cauquenes | Obras - JPVS',
    seoDescription:
      'Construcción general en Cauquenes: ampliaciones, radieres, tabiquería, pintura y terminaciones prolijas con plazos claros y presupuesto transparente.',
    keywords:
      'construccion cauquenes, maestro construccion cauquenes, ampliaciones cauquenes, radieres cauquenes, tabiqueria cauquenes, pintura casas cauquenes',
    image: '/assets/JPVS.jpg',
    webpSrcset: '',
    imageAlt: 'JPVS - Servicios de construcción general en Cauquenes',
    waText: 'Hola JPVS, necesito cotizar un trabajo de Construcción General en Cauquenes.',
    tasks: [
      'Ampliaciones habitacionales, remodelaciones de baños y cocinas.',
      'Construcción de radieres, pavimentos exteriores y reparaciones de albañilería.',
      'Instalación de tabiquería, revestimientos, cielos y puertas.',
      'Trabajos de pintura interior y exterior con preparación adecuada de superficies.',
      'Terminaciones prolijas con entrega revisada y área de trabajo limpia.',
    ],
  },
];

export const METHODOLOGY_STEPS = [
  { num: '01', icon: 'search', title: 'Revisión', desc: 'Diagnóstico preciso en terreno.' },
  { num: '02', icon: 'chat', title: 'Explicación', desc: 'Detallo el problema y solución.' },
  { num: '03', icon: 'request_quote', title: 'Cotización', desc: 'Presupuesto claro y sin sorpresas.' },
  { num: '04', icon: 'thumb_up', title: 'Aprobación', desc: 'Usted decide cuándo iniciar.' },
  { num: '05', icon: 'construction', title: 'Ejecución', desc: 'Trabajo prolijo y eficiente.' },
  { num: '06', icon: 'verified', title: 'Verificación', desc: 'Prueba final y limpieza del área.' },
] as const;

export const PILLARS = [
  {
    icon: 'schedule',
    title: 'Puntualidad',
    subtitle: 'Respetamos siempre la hora acordada para visitas y entregas.',
  },
  {
    icon: 'cleaning_services',
    title: 'Limpieza',
    subtitle: 'Dejamos tu espacio ordenado y limpio al finalizar cada trabajo.',
  },
  {
    icon: 'verified_user',
    title: 'Responsabilidad',
    subtitle: 'No dejamos trabajos a medias y respaldamos nuestra mano de obra.',
  },
  {
    icon: 'speed',
    title: 'Rapidez',
    subtitle: 'Diagnóstico ágil y soluciones efectivas, incluyendo emergencias.',
  },
  {
    icon: 'visibility',
    title: 'Transparencia',
    subtitle: 'Presupuesto claro previo y repuestos nuevos sin sorpresas.',
  },
  {
    icon: 'precision_manufacturing',
    title: 'Prolijidad',
    subtitle: 'Terminaciones firmes, verificadas y pensadas para durar.',
  },
] as const;

export const PROJECTS = [
  {
    title: 'Renovación de cañerías',
    desc: 'Instalación completa de tuberías de cobre bajo lavamanos. Trabajo limpio y garantizado sin filtraciones.',
    image: '/assets/plumbing_repair_1783373752969.jpg',
    webpSrcset: '/assets/plumbing_repair-600.webp 600w, /assets/plumbing_repair-900.webp 900w',
    alt: 'Renovación de cañerías de cobre bajo lavamanos en Cauquenes por JPVS Gasfiter',
  },
  {
    title: 'Reparación de reja metálica',
    desc: 'Soldadura precisa y pulida en portón de acceso, devolviendo la seguridad estructural al hogar.',
    image: '/assets/welding_repair_1783373761433.jpg',
    webpSrcset: '/assets/welding_repair-600.webp 600w, /assets/welding_repair-900.webp 900w',
    alt: 'Reparación y soldadura de reja metálica en Cauquenes por JPVS',
  },
] as const;

export const FAQS = [
  {
    question: '¿Atiendes emergencias?',
    answer:
      'Sí, ofrezco servicio para emergencias fuera del horario habitual según disponibilidad en Cauquenes y alrededores.',
  },
  {
    question: '¿Trabajas fines de semana?',
    answer: 'Sí, trabajo los fines de semana. Puede agendar su visita con anticipación.',
  },
  {
    question: '¿Emites boleta?',
    answer:
      'Sí, emito boleta de honorarios por todos los trabajos realizados para su total tranquilidad.',
  },
  {
    question: '¿Cómo solicito un presupuesto?',
    answer:
      'Puede contactarme vía WhatsApp o por llamada. Tras una evaluación en terreno, le entregaré un presupuesto detallado y transparente.',
  },
] as const;

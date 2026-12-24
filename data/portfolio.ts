/*  ============================================================
    PORTFOLIO DATA — Edita este archivo para actualizar tu portafolio
    ============================================================
    • Agrega, elimina o modifica proyectos, formación, habilidades.
    • Para traducir, cada texto puede ser un objeto con { es: "...", en: "..." }
      o simplemente un string si no requiere traducción.
    • Las imágenes de proyectos van en /public/ y se referencian
      como "/nombre-imagen.png".
    • Los links pueden ser null si no aplican.
    ============================================================ */

/* ─── Types ─── */

export type LocalizedText = string | { es: string; en: string };

/** Función helper para obtener el texto según el idioma seleccionado ('es' | 'en') */
export function getText(text: LocalizedText, lang: "es" | "en"): string {
  if (typeof text === "string") return text;
  return text[lang] || text.es || "";
}

export interface Project {
  id: number;
  title: LocalizedText;
  short_description: LocalizedText;
  tech_stack: string[];
  project_url: string | null;
  github_url: string | null;
  /** Ruta a imagen en /public/, ej: "/proyecto-1.png". Si es null se usa un gradiente. */
  image_url: string | null;
}

export interface AcademicExperience {
  id: number;
  title: LocalizedText;
  institution: LocalizedText;
  description: LocalizedText;
  start_date: string; // formato "YYYY-MM-DD"
  end_date: string | null;
  has_certificate: boolean;
}

export interface Skill {
  id: number;
  name: string;
  /** Categoría para agrupar: "Front-end", "Back-end", "Estilos", "DevOps", "Herramientas", etc. */
  category: LocalizedText;
}

export interface Framework {
  id: number;
  name: string;
  /** Categoría para agrupar: "Web Frontend", "Backend & ORM", "Móvil", "Estilos & UI", etc. */
  category: LocalizedText;
}

/* ─── Proyectos ─── */
export const projects: Project[] = [
  {
    id: 1,
    title: {
      es: "Fashion Store — SaaS E-Commerce Omnicanal",
      en: "Fashion Store — Omnichannel SaaS E-Commerce",
    },
    short_description: {
      es: "Plataforma SaaS omnicanal de comercio electrónico para moda con gestión multisucursal, POS presencial, recomendaciones con IA, visor 3D, operación offline y app móvil con vestidor en Realidad Aumentada.",
      en: "Omnichannel SaaS fashion e-commerce platform featuring multi-branch management, in-store POS, AI recommendations, interactive 3D viewer, offline-first operation, and a mobile AR virtual fitting room app.",
    },
    tech_stack: ["React", "NestJS", "TypeScript", "React Native", "PostgreSQL", "Docker"],
    project_url: "https://www.fashion-store.website",
    github_url: "https://github.com/DrAlastor/ecommerce-web.git",
    image_url: null,
  },
  {
    id: 2,
    title: {
      es: "NexoERP — SaaS ERP Comercial y Contable",
      en: "NexoERP — Commercial & Accounting SaaS ERP",
    },
    short_description: {
      es: "Sistema ERP SaaS multi-inquilino para gestión comercial, inventario, facturación y contabilidad automatizada en tiempo real, complementado con servicio ML y app móvil Flutter para preventa en ruta.",
      en: "Multi-tenant SaaS ERP for commercial management, inventory, billing, and real-time automated accounting, complemented by an ML service and a Flutter mobile app for field pre-sales.",
    },
    tech_stack: ["Angular", "Spring Boot", "Java", "Flutter", "PostgreSQL", "AWS"],
    project_url: "https://www.erp-contable-comercial.online",
    github_url: "https://github.com/DrAlastor/erp-web.git",
    image_url: null,
  },
  {
    id: 3,
    title: {
      es: "Sistema de Información para taller de Motos",
      en: "Motorcycle Workshop Information System",
    },
    short_description: {
      es: "Sistema de información para el control de inventario, servicios de mantenimiento y gestión de clientes de taller mecánico de motos.",
      en: "Information system for managing inventory, maintenance services, and customer records in a motorcycle repair workshop.",
    },
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    project_url: "https://proyecto-taller-moto.vercel.app/",
    github_url: "https://github.com/Livio763/Proyecto_taller_moto.git",
    image_url: null,
  },
  {
    id: 4,
    title: {
      es: "Web para el producto YAKU",
      en: "Website for YAKU Product",
    },
    short_description: {
      es: "Sitio web promocional e interactivo para la presentación y comercialización del producto YAKU.",
      en: "Promotional and interactive website for showcasing and marketing the YAKU product.",
    },
    tech_stack: ["Next.js", "TypeScript", "CSS"],
    project_url: "https://yaku-probiotico.vercel.app/",
    github_url: "https://github.com/DrAlastor/project-nutrition.git",
    image_url: null,
  },
  {
    id: 5,
    title: {
      es: "Sistema de Inscripción Web para postulantes del CUP de la FICCT",
      en: "Web Enrollment System for FICCT CUP Candidates",
    },
    short_description: {
      es: "Plataforma web para la inscripción, gestión de postulantes y seguimiento del proceso de admisión CUP en la FICCT.",
      en: "Web platform for candidate registration, applicant management, and tracking of the FICCT CUP university entry program.",
    },
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    project_url: "https://ficct-admision-app.onrender.com/",
    github_url: "https://github.com/DrAlastor/ficct-admision.git",
    image_url: null,
  },
];

/* ─── Formación y Logros ─── */
export const academicExperiences: AcademicExperience[] = [
  {
    id: 1,
    title: {
      es: "Ingeniería Informática",
      en: "Computer Engineering",
    },
    institution: {
      es: "Universidad Autónoma Gabriel René Moreno (UAGRM)",
      en: "Gabriel René Moreno Autonomous University (UAGRM)",
    },
    description: {
      es: "Carrera en curso de Ingeniería Informática en la Facultad de Ingeniería en Ciencias de la Computación y Telecomunicaciones (FICCT).",
      en: "Ongoing Computer Engineering degree at the Faculty of Computer Science and Telecommunications Engineering (FICCT).",
    },
    start_date: "2023-03-01",
    end_date: null,
    has_certificate: false,
  },
  {
    id: 2,
    title: {
      es: "Feria de Ciencias Facultativa — Estudiante Expositor",
      en: "Faculty Science Fair — Student Exhibitor",
    },
    institution: {
      es: "UAGRM — FICCT — Instituto de Investigación (IICCT)",
      en: "UAGRM — FICCT — Research Institute (IICCT)",
    },
    description: {
      es: "Expositor de Proyecto de Investigación Académica Formativa. Área: Programación. Categoría: Básico. Proyecto: Juego Super Mario Bros.",
      en: "Academic Research Project Exhibitor. Area: Programming. Category: Basic. Project: Super Mario Bros Game.",
    },
    start_date: "2024-07-16",
    end_date: "2024-07-18",
    has_certificate: true,
  },
  {
    id: 3,
    title: {
      es: "Taller de Ciberseguridad: Prácticas y Herramientas Efectivas",
      en: "Cybersecurity Workshop: Effective Practices and Tools",
    },
    institution: {
      es: "UAGRM — FICCT",
      en: "UAGRM — FICCT",
    },
    description: {
      es: "Taller de Ciberseguridad con una duración total de 8 horas académicas. Instructor: Ing. Guido Delgadillo Fernández.",
      en: "Cybersecurity workshop with a total duration of 8 academic hours. Instructor: Eng. Guido Delgadillo Fernández.",
    },
    start_date: "2024-07-13",
    end_date: "2024-07-20",
    has_certificate: true,
  },
  {
    id: 4,
    title: {
      es: "Feria Facultativa — Estudiante Expositor",
      en: "Faculty Fair — Student Exhibitor",
    },
    institution: {
      es: "UAGRM — FICCT — Instituto de Investigación (IICCT)",
      en: "UAGRM — FICCT — Research Institute (IICCT)",
    },
    description: {
      es: "Expositor de Proyecto de Investigación Académica Formativa. Área: Matemáticas y Física. Categoría: Intermedio. Proyecto: Modelado Matemático para la Seguridad Estructural Frente a los Sismos Utilizando Ecuaciones Diferenciales.",
      en: "Academic Research Project Exhibitor. Area: Mathematics and Physics. Category: Intermediate. Project: Mathematical Modeling for Earthquake Structural Safety Using Differential Equations.",
    },
    start_date: "2024-12-12",
    end_date: "2024-12-13",
    has_certificate: true,
  },
  {
    id: 5,
    title: {
      es: "Feria de Ciencias Facultativa — Estudiante Expositor",
      en: "Faculty Science Fair — Student Exhibitor",
    },
    institution: {
      es: "UAGRM — FICCT — Instituto de Investigación (IICCT)",
      en: "UAGRM — FICCT — Research Institute (IICCT)",
    },
    description: {
      es: "Expositor de Proyecto de Investigación Académica Formativa. Área: Programación. Categoría: Intermedio. Proyecto: Análisis, diseño e implementación de un sistema de gestión integral para la cafetería Grano Urbano.",
      en: "Academic Research Project Exhibitor. Area: Programming. Category: Intermediate. Project: Analysis, design and implementation of a comprehensive management system for the Grano Urbano coffee shop.",
    },
    start_date: "2025-07-09",
    end_date: "2025-07-11",
    has_certificate: true,
  },
  {
    id: 6,
    title: {
      es: "Feria de Ciencias Facultativa — Estudiante Expositor",
      en: "Faculty Science Fair — Student Exhibitor",
    },
    institution: {
      es: "UAGRM — FICCT — Instituto de Investigación (IICCT)",
      en: "UAGRM — FICCT — Research Institute (IICCT)",
    },
    description: {
      es: "Expositor de Proyecto de Investigación Académica Formativa. Proyecto: Sistema de Información para taller de Motos — Control de inventario, servicios de mantenimiento y gestión de clientes.",
      en: "Academic Research Project Exhibitor. Project: Motorcycle Workshop Information System — Inventory control, maintenance services, and customer management.",
    },
    start_date: "2026-07-01",
    end_date: "2026-07-03",
    has_certificate: true,
  },
  {
    id: 7,
    title: {
      es: "Feria de Ciencias Facultativa — Estudiante Expositor",
      en: "Faculty Science Fair — Student Exhibitor",
    },
    institution: {
      es: "UAGRM — FICCT — Instituto de Investigación (IICCT)",
      en: "UAGRM — FICCT — Research Institute (IICCT)",
    },
    description: {
      es: "Expositor de Proyecto de Investigación Académica Formativa. Proyecto: Fashion Store — Plataforma SaaS Omnicanal de Comercio Electrónico, Gestión Multisucursal y App Móvil con Realidad Aumentada.",
      en: "Academic Research Project Exhibitor. Project: Fashion Store — Omnichannel SaaS E-Commerce Platform, Multi-Branch Management & AR Mobile App.",
    },
    start_date: "2026-12-01",
    end_date: "2026-12-03",
    has_certificate: true,
  },
];

/* ─── Frameworks Trabajados ─── */
export const frameworks: Framework[] = [
  // Web Frontend
  { id: 1, name: "Next.js", category: { es: "Web Frontend", en: "Web Frontend" } },
  { id: 2, name: "React", category: { es: "Web Frontend", en: "Web Frontend" } },
  { id: 3, name: "Angular", category: { es: "Web Frontend", en: "Web Frontend" } },
  { id: 4, name: "Vite", category: { es: "Web Frontend", en: "Web Frontend" } },

  // Backend & ORM
  { id: 5, name: "NestJS", category: { es: "Backend & ORM", en: "Backend & ORM" } },
  { id: 6, name: "Spring Boot", category: { es: "Backend & ORM", en: "Backend & ORM" } },
  { id: 7, name: "Prisma ORM", category: { es: "Backend & ORM", en: "Backend & ORM" } },
  { id: 8, name: "Spring Data JPA", category: { es: "Backend & ORM", en: "Backend & ORM" } },

  // Móvil
  { id: 9, name: "React Native", category: { es: "Móvil (Fashion Store)", en: "Mobile (Fashion Store)" } },
  { id: 10, name: "Flutter", category: { es: "Móvil (NexoERP)", en: "Mobile (NexoERP)" } },

  // Estilos & 3D
  { id: 11, name: "Tailwind CSS", category: { es: "Estilos & 3D", en: "Styles & 3D" } },
  { id: 12, name: "Three.js", category: { es: "Estilos & 3D", en: "Styles & 3D" } },
];

/* ─── Habilidades Técnicas ─── */
export const skills: Skill[] = [
  // Front-end
  { id: 1, name: "TypeScript", category: { es: "Front-end", en: "Front-end" } },
  { id: 2, name: "React", category: { es: "Front-end", en: "Front-end" } },
  { id: 3, name: "Next.js", category: { es: "Front-end", en: "Front-end" } },
  { id: 4, name: "HTML5", category: { es: "Front-end", en: "Front-end" } },

  // Estilos
  { id: 5, name: "CSS3", category: { es: "Estilos", en: "Styles" } },
  { id: 6, name: "Tailwind CSS", category: { es: "Estilos", en: "Styles" } },

  // Back-end
  { id: 7, name: "Python", category: { es: "Back-end", en: "Back-end" } },
  { id: 8, name: "Node.js", category: { es: "Back-end", en: "Back-end" } },
  { id: 9, name: "JavaScript", category: { es: "Back-end", en: "Back-end" } },

  // Herramientas / Tools
  { id: 10, name: "Git", category: { es: "Herramientas", en: "Tools" } },
  { id: 11, name: "GitHub", category: { es: "Herramientas", en: "Tools" } },
  { id: 12, name: "Antigravity IDE", category: { es: "Herramientas", en: "Tools" } },
];

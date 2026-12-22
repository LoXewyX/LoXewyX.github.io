export type ProjectCategory = 'Web' | 'Android' | 'Python';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  repo: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  code: string;
  skills: Skill[];
}

export interface TimelineItem {
  period: string;
  role: string;
  place: string;
  description: string;
  type: 'Formación' | 'Experiencia';
  current?: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  meta?: string;
}

export const profile = {
  name: 'Luis Ruiz Caracuel',
  alias: 'LoXewyX',
  role: 'Desarrollador Full-Stack Junior',
  location: 'España · Remoto',
  email: 'luisruizcaracuel@gmail.com',
  github: 'https://github.com/loxewyx',
  linkedin: 'https://linkedin.com/in/loxewyx',
};

export const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Stack', href: '#stack' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Contacto', href: '#contacto' },
];

export const stats = [
  { value: '04', label: 'años entre formación y proyectos reales', code: 'EXP' },
  { value: '10+', label: 'proyectos públicos en GitHub', code: 'REP' },
  { value: '04', label: 'áreas: web, móvil, datos y cloud', code: 'DOM' },
  { value: '02', label: 'etapas en Inetum: becario e interno', code: 'INET' },
];

export const projects: Project[] = [
  {
    id: 'protea',
    title: 'Protea',
    category: 'Python',
    description:
      'Lenguaje de programación de sistemas tipo Rust, desarrollado con ayuda de IA, que compila a ensamblador NASM para Intel x86_64 en Linux. Su compilador combina Python con un acelerador en Rust mediante PyO3, y gestiona la memoria sin recolector de basura.',
    tech: ['Python', 'Rust', 'PyO3', 'NASM', 'x86_64 ASM'],
    repo: 'https://github.com/LoXewyX/protea',
    image: '/renders/protea.svg',
    imageAlt: 'Render de dos paneles de código: fuente de Protea y ensamblador x86_64 generado',
    featured: true,
  },
  {
    id: 'profit',
    title: 'ProFit',
    category: 'Android',
    description:
      'App de deporte para crear rutinas, seguir entrenos y configurar recordatorios. Incluye una biblioteca de ejercicios con demostraciones, historial de sesiones y seguimiento de medidas, y funciona sin conexión.',
    tech: ['Preact', 'Capacitor', 'Android'],
    repo: 'https://github.com/LoXewyX/ProFit',
    image: '/renders/profit.svg',
    imageAlt: 'Render de un móvil con una rutina de entrenamiento y un panel de progreso semanal',
  },
  {
    id: 'tables',
    title: 'Tables',
    category: 'Android',
    description:
      'Aplicación Android para crear mesas de restaurante y salas: dibuja el plano, coloca mesas, sillas, paredes y textos, y organiza a los invitados.',
    tech: ['Preact', 'TypeScript', 'Capacitor', 'Tailwind CSS', 'Android'],
    repo: 'https://github.com/LoXewyX/Tables',
    image: '/renders/tables.svg',
    imageAlt: 'Render de un plano de restaurante con mesas, sillas y una lista de invitados',
  },
  {
    id: 'norvelang',
    title: 'Norvelang',
    category: 'Python',
    description:
      'Lenguaje de procesamiento de datos multi-fuente con pipelines de estilo SQL sobre CSV, JSON, XML, SQLite y Excel. Incluye CLI, API de Python y resolución automática de columnas en los joins.',
    tech: ['Python', 'Lark', 'Pandas', 'OpenPyXL', 'CLI'],
    repo: 'https://github.com/LoXewyX/Norvelang',
    image: '/renders/norvelang.svg',
    imageAlt: 'Render de un pipeline de datos que conecta CSV, JSON, XML, SQLite y Excel con una tabla de resultados',
  },
  {
    id: 'lexica',
    title: 'Léxica',
    category: 'Web',
    description:
      'Aplicación para aprender palabras con sesiones de 10, 20 o 30 preguntas, siete familias de vocabulario y cuatro niveles de dificultad. Funciona sin backend con un diccionario offline en IndexedDB.',
    tech: ['Preact', 'Vite', 'JavaScript', 'IndexedDB'],
    repo: 'https://github.com/LoXewyX/lexica',
    image: '/renders/lexica.svg',
    imageAlt: 'Render de tarjetas de vocabulario y un panel de progreso de una sesión',
  },
  {
    id: 'wikinox',
    title: 'Wikinox',
    category: 'Web',
    description:
      'Wiki de matemáticas de código abierto con temas, categorías y niveles de dificultad. Incluye fórmulas renderizadas con KaTeX y gráficas de funciones interactivas.',
    tech: ['Preact', 'TypeScript', 'Tailwind CSS', 'KaTeX'],
    repo: 'https://github.com/LoXewyX/Wikinox',
    image: '/renders/wikinox.svg',
    imageAlt: 'Render de una wiki de matemáticas con una fórmula y la gráfica de una función',
  },
  {
    id: 'foodlens',
    title: 'Foodlens',
    category: 'Android',
    description:
      'Escáner de códigos de barras para Android: lee el código de un producto y muestra su información nutricional, Nutriscore, alérgenos, favoritos y productos recientes a través de Open Food Facts.',
    tech: ['Kotlin', 'Android', 'Jetpack Compose', 'Open Food Facts'],
    repo: 'https://github.com/LoXewyX/Foodlens',
    image: '/renders/foodlens.svg',
    imageAlt: 'Render de un móvil escaneando el código de barras de un producto',
  },
];

export const projectFilters: Array<'Todos' | ProjectCategory> = [
  'Todos',
  'Web',
  'Android',
  'Python',
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Lenguajes',
    code: 'LANG',
    skills: [
      { name: 'JavaScript', icon: '/img/javascript.webp' },
      { name: 'TypeScript', icon: '/img/typescript.webp' },
      { name: 'PHP', icon: '/img/php.svg' },
      { name: 'Kotlin', icon: '/img/kotlin.svg' },
      { name: 'Java', icon: '/img/java.webp' },
      { name: 'Python', icon: '/img/python.webp' },
      { name: 'C#', icon: '/img/dotnet.webp' },
      { name: 'Rust', icon: '/img/rust.webp' },
      { name: 'Go', icon: '/img/go.webp' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & móvil',
    code: 'UI',
    skills: [
      { name: 'React', icon: '/img/react.webp' },
      { name: 'Preact', icon: '/img/preact.webp' },
      { name: 'Angular', icon: '/img/angular.webp' },
      { name: 'Next.js', icon: '/img/nextjs.webp' },
      { name: 'React Native', icon: '/img/react-native.svg' },
      { name: 'Tailwind CSS', icon: '/img/tailwindcss.webp' },
      { name: 'Bootstrap', icon: '/img/bootstrap.webp' },
      { name: 'HTMX', icon: '/img/htmx.webp' },
      { name: 'Android Studio', icon: '/img/android.svg' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & datos',
    code: 'DATA',
    skills: [
      { name: 'Node.js', icon: '/img/node.svg' },
      { name: 'Express', icon: '/img/express.webp' },
      { name: 'Elysia', icon: '/img/elysia.webp' },
      { name: 'Laravel', icon: '/img/laravel.svg' },
      { name: 'Spring', icon: '/img/spring.webp' },
      { name: '.NET', icon: '/img/dotnet.webp' },
      { name: 'PostgreSQL', icon: '/img/postgresql.webp' },
      { name: 'MySQL / MariaDB', icon: '/img/mysql.webp' },
      { name: 'MongoDB', icon: '/img/mongodb.webp' },
      { name: 'Prisma', icon: '/img/prisma.webp' },
      { name: 'Turso', icon: '/img/turso.webp' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & herramientas',
    code: 'OPS',
    skills: [
      { name: 'Azure', icon: '/img/azure.svg' },
      { name: 'Git', icon: '/img/git.svg' },
      { name: 'GitHub', icon: '/img/github.svg' },
      { name: 'Tauri', icon: '/img/tauri.svg' },
      { name: 'APIs REST', icon: '/img/api.svg' },
      { name: 'Google Drive API', icon: '/img/drive.svg' },
    ],
  },
];

export const timeline: TimelineItem[] = [
  {
    period: '2026 — Actualidad',
    role: 'Ciencia de Datos Aplicada',
    place: 'UOC · Universitat Oberta de Catalunya',
    description:
      'Cursando este 2026 el grado de Ciencia de Datos Aplicada, con foco en programación, estadística y análisis de datos.',
    type: 'Formación',
    current: true,
  },
  {
    period: '2023 — 2025',
    role: 'CFGS Desarrollo de Aplicaciones Multiplataforma',
    place: 'Institut Baix Camp',
    description:
      'Formación en aplicaciones móviles, web y de escritorio, bases de datos y entornos empresariales. Nota media: 7,5.',
    type: 'Formación',
  },
  {
    period: '2023 — 2024',
    role: 'Interno full-stack',
    place: 'Inetum',
    description:
      'Desarrollo full-stack y servicios cloud en Azure: consultas KQL, Data Factory y más.',
    type: 'Experiencia',
  },
  {
    period: '2022 — 2023',
    role: 'Becario de desarrollo',
    place: 'Inetum',
    description:
      'Primer contacto con el desarrollo profesional, el trabajo en equipo y los ciclos completos de un producto.',
    type: 'Experiencia',
  },
];

export const certifications: Certification[] = [
  {
    title: 'Bootcamp Full-Stack Spring + Angular',
    issuer: 'Fundación Esplai · T-Systems',
    year: '2020',
    meta: '250 horas',
  },
  {
    title: 'EDA: Exploratory Data Analysis con Python',
    issuer: 'OpenWebinars',
    year: '2023',
  },
  {
    title: 'Visualización de datos con Python',
    issuer: 'OpenWebinars',
    year: '2023',
  },
  {
    title: 'Python 3 desde cero',
    issuer: 'OpenWebinars',
    year: '2023',
  },
];

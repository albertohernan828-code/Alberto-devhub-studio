export const statuses = ['Pendiente', 'En progreso', 'Completado'];
export const projectStages = ['Idea', 'En desarrollo', 'En revisión', 'Producción', 'Archivado'];
export const categories = ['JavaScript', 'React', 'CSS', 'Supabase', 'Git', 'Diseño', 'General'];
export const types = ['Documentación', 'Curso', 'Video', 'Artículo', 'Herramienta'];
export const suggestedTechnologies = [
  'React',
  'JavaScript',
  'TypeScript',
  'CSS Grid',
  'Vite',
  'Supabase',
  'PostgreSQL',
  'Git',
  'Motion',
  'Lucide'
];

export const coverPresets = [
  { id: 'preset:skyfall', label: 'Skyfall Violeta', gradient: 'linear-gradient(135deg, #1b1335 0%, #5b21b6 55%, #be185d 100%)' },
  { id: 'preset:obsidian', label: 'Obsidiana Deep', gradient: 'linear-gradient(135deg, #090a0f 0%, #1e293b 55%, #4338ca 100%)' },
  { id: 'preset:editorial', label: 'Editorial Studio', gradient: 'linear-gradient(135deg, #141413 0%, #3f2b22 55%, #d9482b 100%)' },
  { id: 'preset:forest', label: 'Bosque Supabase', gradient: 'linear-gradient(135deg, #0d221c 0%, #1e3f35 55%, #10b981 100%)' },
  { id: 'preset:cobalt', label: 'Cobalto Tech', gradient: 'linear-gradient(135deg, #0b132b 0%, #1d4ed8 55%, #06b6d4 100%)' }
];

const BASE_DATE = '2026-12-13T00:00:00Z';

export const demo = [
  {
    id: 'demo-r0',
    kind: 'resource',
    title: 'MDN · Guía de JavaScript',
    url: 'https://developer.mozilla.org/es/docs/Web/JavaScript/Guide',
    cover_url: 'preset:obsidian',
    category: 'JavaScript',
    type: 'Documentación',
    status: 'Completado',
    project_stage: 'Producción',
    technologies: ['JavaScript', 'DOM', 'ES2025'],
    progress: 100,
    modules: [
      { id: 'm-js-1', title: 'Sintaxis, tipos y cierres léxicos', group: 'Módulo 1 · Base', duration: '20 min', completed: true },
      { id: 'm-js-2', title: 'Asincronía con Promesas y async/await', group: 'Módulo 2 · Flujo', duration: '35 min', completed: true },
      { id: 'm-js-3', title: 'Módulos ES y manipulación del DOM', group: 'Módulo 3 · Navegador', duration: '25 min', completed: true }
    ],
    favorite: true,
    notes: 'Referencia esencial para dominar arreglos, closures, asincronía y manipulación del DOM.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-r1',
    kind: 'resource',
    title: 'React · Aprende React',
    url: 'https://react.dev/learn',
    cover_url: 'preset:skyfall',
    category: 'React',
    type: 'Curso',
    status: 'En progreso',
    project_stage: 'En desarrollo',
    technologies: ['React', 'JavaScript', 'Vite'],
    progress: 67,
    modules: [
      { id: 'm-re-1', title: 'Modelo mental de componentes y JSX', group: 'Módulo 1 · Fundamentos', duration: '18 min', completed: true },
      { id: 'm-re-2', title: 'Estado local, inmutabilidad y eventos', group: 'Módulo 1 · Fundamentos', duration: '24 min', completed: true },
      { id: 'm-re-3', title: 'Hooks esenciales: useEffect y useRef', group: 'Módulo 2 · Hooks', duration: '32 min', completed: true },
      { id: 'm-re-4', title: 'Custom Hooks y sincronización con APIs', group: 'Módulo 2 · Hooks', duration: '29 min', completed: true },
      { id: 'm-re-5', title: 'Formularios, transiciones y optimización', group: 'Módulo 3 · Arquitectura', duration: '34 min', completed: false },
      { id: 'm-re-6', title: 'Patrones de composición y accesibilidad', group: 'Módulo 3 · Arquitectura', duration: '26 min', completed: false }
    ],
    favorite: true,
    notes: 'Ruta principal de componentes, estado derivado, hooks personalizados y renderizado limpio.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-r2',
    kind: 'resource',
    title: 'Supabase · Primeros pasos',
    url: 'https://supabase.com/docs',
    cover_url: 'preset:forest',
    category: 'Supabase',
    type: 'Documentación',
    status: 'Pendiente',
    project_stage: 'Idea',
    technologies: ['Supabase', 'PostgreSQL', 'RLS'],
    progress: 0,
    modules: [
      { id: 'm-sb-1', title: 'Autenticación con correo y sesión persistente', group: 'Módulo 1 · Auth', duration: '22 min', completed: false },
      { id: 'm-sb-2', title: 'Diseño de tablas y políticas RLS por usuario', group: 'Módulo 2 · Seguridad', duration: '30 min', completed: false }
    ],
    favorite: false,
    notes: 'Configuración de PostgreSQL, políticas Row Level Security y cliente JS en Vite.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-r3',
    kind: 'resource',
    title: 'CSS Grid · Guía completa',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout',
    cover_url: 'preset:editorial',
    category: 'CSS',
    type: 'Documentación',
    status: 'En progreso',
    project_stage: 'En desarrollo',
    technologies: ['CSS Grid', 'Flexbox', 'Responsive'],
    progress: 50,
    modules: [
      { id: 'm-css-1', title: 'Grids asimétricos Bento y minmax()', group: 'Módulo 1 · Layout', duration: '20 min', completed: true },
      { id: 'm-css-2', title: 'Subgrid y diseño fluido sin media queries excesivas', group: 'Módulo 2 · Fluidez', duration: '28 min', completed: false }
    ],
    favorite: false,
    notes: 'Patrones asimétricos Bento, alineación fluida y arquitectura responsive Mobile First.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-r4',
    kind: 'resource',
    title: 'GitHub · Documentación',
    url: 'https://docs.github.com/',
    cover_url: 'preset:cobalt',
    category: 'Git',
    type: 'Documentación',
    status: 'Completado',
    project_stage: 'Producción',
    technologies: ['Git', 'GitHub'],
    progress: 100,
    modules: [
      { id: 'm-git-1', title: 'Ramas, Pull Requests y flujo de revisión', group: 'Módulo 1 · Flujo', duration: '20 min', completed: true }
    ],
    favorite: false,
    notes: 'Publicar, versionar y gestionar repositorios colaborativos.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-r5',
    kind: 'resource',
    title: 'Vite · Guía de compilación',
    url: 'https://vite.dev/guide/',
    cover_url: 'preset:skyfall',
    category: 'React',
    type: 'Herramienta',
    status: 'Pendiente',
    project_stage: 'Idea',
    technologies: ['Vite', 'React'],
    progress: 0,
    modules: [],
    favorite: false,
    notes: 'Entorno de desarrollo rápido, variables VITE_ y empaquetado de producción.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-p0',
    kind: 'project',
    title: 'ConnectLab',
    url: '',
    cover_url: 'preset:skyfall',
    category: 'React',
    type: 'Proyecto',
    status: 'En progreso',
    project_stage: 'En desarrollo',
    technologies: ['React', 'Vite', 'Supabase'],
    progress: 65,
    modules: [
      { id: 'm-cl-1', title: 'Estructura de rutas y estado global', group: 'Fase 1 · Base', duration: 'Hito', completed: true },
      { id: 'm-cl-2', title: 'Integración de autenticación y persistencia', group: 'Fase 2 · Backend', duration: 'Hito', completed: false }
    ],
    favorite: true,
    notes: 'Aplicación colaborativa del curso de Frontend con arquitectura modular en React.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-p1',
    kind: 'project',
    title: 'AlgorithmLab',
    url: '',
    cover_url: 'preset:cobalt',
    category: 'JavaScript',
    type: 'Proyecto',
    status: 'Completado',
    project_stage: 'Producción',
    technologies: ['JavaScript', 'CSS Grid'],
    progress: 100,
    modules: [],
    favorite: false,
    notes: 'Laboratorio visual de algoritmos y estructuras de datos en JavaScript puro.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-p2',
    kind: 'project',
    title: 'StockLab',
    url: '',
    cover_url: 'preset:forest',
    category: 'JavaScript',
    type: 'Proyecto',
    status: 'Completado',
    project_stage: 'Producción',
    technologies: ['JavaScript', 'HTML5'],
    progress: 100,
    modules: [],
    favorite: false,
    notes: 'Control de inventario y métricas dinámicas en tiempo real.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-p3',
    kind: 'project',
    title: 'TechCatalog',
    url: '',
    cover_url: 'preset:editorial',
    category: 'CSS',
    type: 'Proyecto',
    status: 'Completado',
    project_stage: 'Producción',
    technologies: ['CSS Grid', 'Responsive'],
    progress: 100,
    modules: [],
    favorite: false,
    notes: 'Catálogo editorial responsive con Bento Grid y tipografía expresiva.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  },
  {
    id: 'demo-p4',
    kind: 'project',
    title: 'CineLab',
    url: '',
    cover_url: 'preset:obsidian',
    category: 'JavaScript',
    type: 'Proyecto',
    status: 'Completado',
    project_stage: 'Producción',
    technologies: ['JavaScript', 'APIs'],
    progress: 100,
    modules: [],
    favorite: false,
    notes: 'Explorador de cartelera y colecciones curadas con filtros instantáneos.',
    created_at: BASE_DATE,
    updated_at: BASE_DATE
  }
];

export const defaultProfile = () => ({
  full_name: 'Desarrollador Studio',
  avatar_url: '',
  visual_theme: 'dark',
  reduced_motion: false,
  compact_density: false
});

export const emptyItem = (kind = 'resource') => ({
  kind,
  title: '',
  url: '',
  cover_url: kind === 'project' ? 'preset:skyfall' : 'preset:obsidian',
  category: 'General',
  type: kind === 'project' ? 'Proyecto' : 'Documentación',
  status: 'Pendiente',
  project_stage: kind === 'project' ? 'En desarrollo' : 'Idea',
  technologies: [],
  progress: 0,
  modules: [],
  favorite: false,
  notes: ''
});

export function safeUrl(value) {
  if (!value || !String(value).trim()) return '';
  const trimmed = String(value).trim();
  if (trimmed.startsWith('preset:')) return trimmed;
  try {
    const u = new URL(trimmed);
    return ['https:', 'http:'].includes(u.protocol) ? u.href : null;
  } catch {
    return null;
  }
}

export function safeExternalLink(value) {
  if (!value || !String(value).trim() || String(value).trim().startsWith('preset:')) return '';
  return safeUrl(value);
}

export function clampProgress(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.min(100, Math.round(num)));
}

export function normalizeItem(raw) {
  const kind = raw.kind === 'project' ? 'project' : 'resource';
  const status = statuses.includes(raw.status) ? raw.status : 'Pendiente';
  const modules = Array.isArray(raw.modules)
    ? raw.modules.map((m, idx) => ({
        id: m.id || `mod-${idx}`,
        title: String(m.title || '').trim(),
        group: String(m.group || 'Módulo').trim(),
        duration: String(m.duration || '15 min').trim(),
        completed: Boolean(m.completed)
      })).filter(m => m.title)
    : [];

  let progress = clampProgress(raw.progress);
  if (raw.progress === undefined || raw.progress === null) {
    progress = status === 'Completado' ? 100 : status === 'En progreso' ? 50 : 0;
  }

  return {
    ...emptyItem(kind),
    ...raw,
    kind,
    status,
    project_stage: projectStages.includes(raw.project_stage)
      ? raw.project_stage
      : status === 'Completado'
        ? 'Producción'
        : 'En desarrollo',
    technologies: Array.isArray(raw.technologies) ? raw.technologies.filter(Boolean) : [],
    modules,
    progress,
    favorite: Boolean(raw.favorite),
    cover_url: raw.cover_url || (kind === 'project' ? 'preset:skyfall' : 'preset:obsidian'),
    created_at: raw.created_at || new Date().toISOString(),
    updated_at: raw.updated_at || raw.created_at || new Date().toISOString()
  };
}

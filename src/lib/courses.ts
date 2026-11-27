// Catálogo de ejemplo. Cuando se conecte Firebase, estos datos pasan a Firestore y solo cambia de dónde se leen.
import type { Lang } from './i18n'

export type Category = 'frontend' | 'backend' | 'tools'
export type Level = 'beginner' | 'intermediate' | 'advanced'
type Text = Record<Lang, string>

export type Course = {
  slug: string
  title: Text
  summary: Text
  category: Category
  level: Level
  hours: number
  price: number
  seats: number
  /** Cupo total, para mostrar cuánto queda. */
  capacity: number
  icon: 'layout' | 'braces' | 'atom' | 'type' | 'server' | 'database' | 'branch' | 'layers' | 'flask'
  gradient: string
  syllabus: { title: Text; lessons: Text[] }[]
}

const t = (es: string, en: string): Text => ({ es, en })
const unit = (es: string, en: string, lessons: [string, string][]) => ({
  title: t(es, en),
  lessons: lessons.map(([a, b]) => t(a, b)),
})

export const COURSES: Course[] = [
  {
    slug: 'html-css',
    title: t('HTML y CSS desde cero', 'HTML and CSS from scratch'),
    summary: t('Armá páginas que se ven bien en cualquier pantalla.', 'Build pages that look right on any screen.'),
    category: 'frontend', level: 'beginner', hours: 18, price: 15, seats: 24, capacity: 30,
    icon: 'layout', gradient: 'from-orange-400 to-rose-500',
    syllabus: [
      unit('La estructura', 'Structure', [['Etiquetas y semántica', 'Tags and semantics'], ['Formularios', 'Forms']]),
      unit('El diseño', 'Layout', [['Flexbox', 'Flexbox'], ['Grid', 'Grid'], ['Diseño adaptable', 'Responsive design']]),
    ],
  },
  {
    slug: 'javascript',
    title: t('JavaScript esencial', 'Essential JavaScript'),
    summary: t('La base para que una página haga cosas.', 'The foundation to make pages do things.'),
    category: 'frontend', level: 'beginner', hours: 32, price: 25, seats: 11, capacity: 30,
    icon: 'braces', gradient: 'from-amber-300 to-yellow-500',
    syllabus: [
      unit('El lenguaje', 'The language', [['Variables y tipos', 'Variables and types'], ['Funciones', 'Functions'], ['Arrays y objetos', 'Arrays and objects']]),
      unit('El navegador', 'The browser', [['El DOM y los eventos', 'DOM and events'], ['Pedidos con fetch', 'Requests with fetch']]),
    ],
  },
  {
    slug: 'react',
    title: t('React en proyectos reales', 'React in real projects'),
    summary: t('Componentes, estado y datos, construyendo una tienda.', 'Components, state and data, building a store.'),
    category: 'frontend', level: 'intermediate', hours: 40, price: 39, seats: 7, capacity: 25,
    icon: 'atom', gradient: 'from-cyan-400 to-blue-600',
    syllabus: [
      unit('Fundamentos', 'Fundamentals', [['Componentes y props', 'Components and props'], ['Estado y eventos', 'State and events']]),
      unit('La aplicación', 'The app', [['Rutas', 'Routing'], ['Context', 'Context'], ['Traer datos', 'Fetching data']]),
    ],
  },
  {
    slug: 'typescript',
    title: t('TypeScript sin miedo', 'TypeScript without fear'),
    summary: t('Tipos que te avisan del error antes que el usuario.', 'Types that catch errors before your users do.'),
    category: 'frontend', level: 'intermediate', hours: 22, price: 29, seats: 16, capacity: 25,
    icon: 'type', gradient: 'from-sky-400 to-indigo-600',
    syllabus: [
      unit('Tipar lo cotidiano', 'Typing the everyday', [['Tipos e interfaces', 'Types and interfaces'], ['Uniones', 'Unions']]),
      unit('Un paso más', 'Going further', [['Genéricos', 'Generics'], ['TypeScript con React', 'TypeScript with React']]),
    ],
  },
  {
    slug: 'nextjs',
    title: t('Next.js de punta a punta', 'Next.js end to end'),
    summary: t('Sitios rápidos, con SEO y lógica en el servidor.', 'Fast sites with SEO and server logic.'),
    category: 'frontend', level: 'advanced', hours: 30, price: 45, seats: 0, capacity: 20,
    icon: 'layers', gradient: 'from-neutral-500 to-neutral-900',
    syllabus: [
      unit('El modelo', 'The model', [['App Router', 'App Router'], ['Componentes de servidor', 'Server components']]),
      unit('A producción', 'Shipping', [['Metadatos y SEO', 'Metadata and SEO'], ['Despliegue', 'Deployment']]),
    ],
  },
  {
    slug: 'node',
    title: t('APIs con Node.js', 'APIs with Node.js'),
    summary: t('Diseñá, protegé y publicá tu propia API.', 'Design, protect and publish your own API.'),
    category: 'backend', level: 'intermediate', hours: 36, price: 39, seats: 19, capacity: 25,
    icon: 'server', gradient: 'from-lime-400 to-emerald-600',
    syllabus: [
      unit('La API', 'The API', [['HTTP y rutas', 'HTTP and routes'], ['Validación', 'Validation']]),
      unit('En serio', 'For real', [['Autenticación', 'Authentication'], ['Errores y registros', 'Errors and logs']]),
    ],
  },
  {
    slug: 'firebase',
    title: t('Firebase y datos en tiempo real', 'Firebase and real-time data'),
    summary: t('Base de datos, login y reglas de seguridad bien puestas.', 'Database, sign-in and security rules done right.'),
    category: 'backend', level: 'intermediate', hours: 20, price: 29, seats: 3, capacity: 20,
    icon: 'database', gradient: 'from-yellow-400 to-orange-600',
    syllabus: [
      unit('Firestore', 'Firestore', [['Modelar datos', 'Modeling data'], ['Consultas', 'Queries']]),
      unit('Seguridad', 'Security', [['Authentication', 'Authentication'], ['Reglas', 'Rules']]),
    ],
  },
  {
    slug: 'git',
    title: t('Git y trabajo en equipo', 'Git and teamwork'),
    summary: t('Commits, ramas y revisiones sin romper nada.', 'Commits, branches and reviews without breaking things.'),
    category: 'tools', level: 'beginner', hours: 10, price: 9, seats: 40, capacity: 50,
    icon: 'branch', gradient: 'from-fuchsia-500 to-purple-700',
    syllabus: [
      unit('Lo básico', 'Basics', [['Commits', 'Commits'], ['Ramas', 'Branches']]),
      unit('En equipo', 'As a team', [['Pull requests', 'Pull requests'], ['Resolver conflictos', 'Resolving conflicts']]),
    ],
  },
  {
    slug: 'testing',
    title: t('Testing que sirve', 'Testing that pays off'),
    summary: t('Probá lo que importa y cambiá código sin sustos.', 'Test what matters and change code without fear.'),
    category: 'tools', level: 'advanced', hours: 16, price: 35, seats: 14, capacity: 20,
    icon: 'flask', gradient: 'from-teal-400 to-cyan-700',
    syllabus: [
      unit('Qué probar', 'What to test', [['Pruebas unitarias', 'Unit tests'], ['Pruebas de componentes', 'Component tests']]),
      unit('El flujo completo', 'The whole flow', [['De punta a punta', 'End to end'], ['Integración continua', 'Continuous integration']]),
    ],
  },
]

// Cada escuela tiene su tono dentro de los verdes, y se repite en toda la academia.
export const SCHOOLS = {
  frontend: { gradient: 'from-green-800 to-green-600', chip: 'bg-green-700 text-white', bar: 'bg-green-500', tint: 'bg-green-500/10' },
  backend: { gradient: 'from-teal-800 to-teal-600', chip: 'bg-teal-700 text-white', bar: 'bg-teal-500', tint: 'bg-teal-500/10' },
  tools: { gradient: 'from-lime-800 to-lime-700', chip: 'bg-lime-800 text-white', bar: 'bg-lime-500', tint: 'bg-lime-500/10' },
} as const

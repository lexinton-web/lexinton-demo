/**
 * Tratamiento visual de los encabezados de páginas interiores (PageHero y TasarHero).
 *
 * "Velo oscuro" (aprobado dic-2026, ver docs/DECISIONES.md §8): azul noche del home
 * (#0f1923) sólido detrás del texto, que se abre hacia la foto a color a la derecha.
 * Hasta lg (celular y tablet) el texto ocupa casi todo el ancho, así que el velo es parejo.
 */

export const hero = {
  section: 'bg-[#0f1923]',
  image: 'object-cover object-right',
  overlay:
    'bg-[#0f1923]/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0f1923] lg:from-35% lg:via-[#0f1923]/85 lg:via-50% lg:to-[#0f1923]/10',
  eyebrow: 'text-white/75',
  title: 'text-white',
  emphasis: 'text-white/75',
  description: 'text-white/85',
} as const

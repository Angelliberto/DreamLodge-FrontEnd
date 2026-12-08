import type { CulturalCategory, CulturalItem } from '../types/CulturalItem';

const ALIASES: Record<string, CulturalCategory> = {
  cine: 'cine',
  pelicula: 'cine',
  peliculas: 'cine',
  serie: 'cine',
  series: 'cine',
  tv: 'cine',
  film: 'cine',
  movie: 'cine',
  musica: 'musica',
  music: 'musica',
  album: 'musica',
  literatura: 'literatura',
  libro: 'literatura',
  libros: 'literatura',
  book: 'literatura',
  videojuegos: 'videojuegos',
  juego: 'videojuegos',
  juegos: 'videojuegos',
  game: 'videojuegos',
  games: 'videojuegos',
  'arte-visual': 'arte-visual',
  artevisual: 'arte-visual',
  arte: 'arte-visual',
};

/** Maps backend values such as `música` to the category keys the UI uses. */
export function normalizeCulturalCategory(raw: unknown): CulturalCategory | null {
  const key = String(raw ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
  if (!key) return null;
  return ALIASES[key] ?? null;
}

export function normalizeCulturalItem<T>(item: T): T {
  if (!item || typeof item !== 'object') return item;
  const record = item as { category?: unknown };
  const category = normalizeCulturalCategory(record.category);
  if (!category || category === record.category) return item;
  return { ...item, category };
}

export function normalizeCulturalItems(items: CulturalItem[] | null | undefined): CulturalItem[] {
  if (!Array.isArray(items)) return [];
  return items.map((item) => normalizeCulturalItem(item));
}

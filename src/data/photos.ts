import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*/*.jpg', { eager: true });

/** Vrátí fotky ze složky src/assets/photos/<folder>, seřazené podle názvu. */
export function photos(folder: string): ImageMetadata[] {
  return Object.entries(all)
    .filter(([p]) => p.includes(`/photos/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, m]) => m.default);
}

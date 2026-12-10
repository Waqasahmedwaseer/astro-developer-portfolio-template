import type { ImageMetadata } from 'astro';

// Every picture on the site is one of the files in src/assets. Data files refer to them by key.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.png', { eager: true });

export function image(key: string): ImageMetadata {
  const hit = files[`/src/assets/work/${key}.png`] ?? files[`/src/assets/${key}.png`];
  if (!hit) throw new Error(`Missing image: ${key}`);
  return hit.default;
}

/** Paths of the files the owner has added under public/images (see vite.config.ts). */
const files: readonly string[] = __PUBLIC_IMAGES__

/**
 * The image for `name` in `folder`, for example ('clients', 'halal-munchies') or ('team', 'adil'),
 * in any supported format. `undefined` until the file exists, so callers can show a text fallback.
 */
export function publicImage(folder: 'clients' | 'team', name: string) {
  return files.find((file) => new RegExp(`^/images/${folder}/${name}\\.[a-z]+$`, 'i').test(file))
}

/** Try these extensions in order (put the type you use most first). */
export const PHOTO_EXTENSIONS = [".jpeg", ".jpg", ".heic"];

export function photoCandidatesForSlot(slot) {
  return PHOTO_EXTENSIONS.map((ext) => `assets/photos/${slot}${ext}`);
}

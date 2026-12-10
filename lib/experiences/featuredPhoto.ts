import type { ExperiencePhoto } from "./byuPilots";

export function featuredPhoto(photos: readonly ExperiencePhoto[], featuredPhotoId?: string) {
  return photos.find((photo) => photo.id === featuredPhotoId) ?? photos[0];
}

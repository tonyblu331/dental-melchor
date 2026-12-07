import { withBase } from '../lib/withBase';

const photos: Record<string, string> = {
  limpieza: '/images/limpieza.jpg',
  ortodoncia: '/images/ortodoncia.jpg',
  implantes: '/images/implantes.jpg',
  blanqueamiento: '/images/blanqueamiento.jpg',
};

export function treatmentImage(id: string): string {
  return withBase(photos[id] ?? '/images/hero.jpg');
}

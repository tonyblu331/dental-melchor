import { clinic } from './clinic';

export const page = {
  skip: 'Saltar al contenido',
  book: 'Consulta',
  more: 'Más información',
  map: 'Ver en el mapa',
  facebook: 'Facebook',
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
  heroTitleId: 'clinic-name',
  mainId: 'contenido',
  heroId: 'inicio',
  nav: [
    { href: '/tratamientos', label: 'Tratamientos' },
    { href: '/nosotros', label: 'Nosotros' },
    { href: '/blog', label: 'Blog' },
  ],
  sections: {
    servicios: {
      id: 'servicios',
      title: 'Qué se atiende',
    },
    consulta: {
      id: 'consulta',
      title: 'En la consulta.',
    },
    trabajo: {
      id: 'trabajo',
      title: 'Casos',
    },
    preguntas: {
      id: 'preguntas',
      title: 'Preguntas frecuentes',
    },
    visita: {
      id: 'visita',
      title: 'Visita y horario.',
    },
  },
} as const;

export function documentTitle(): string {
  return `${clinic.name.value} · ${clinic.place.value}`;
}

export function pageDescription(): string {
  return `Clínica dental del ${clinic.name.value} en ${clinic.place.value}, Piantini, Santo Domingo. ${clinic.addressLine.value}. Limpieza, ortodoncia, implantes, endodoncia, prótesis, extracciones y odontopediatría.`;
}

export function heroLine(): string {
  return `${clinic.place.value}, Piantini, Santo Domingo. Nivel ${clinic.level.value}, sector ${clinic.sector.value}, local ${clinic.local.value}.`;
}

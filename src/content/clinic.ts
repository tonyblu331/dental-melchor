/** A fact the page can render. Provisional values fill a blank on the intake form. */
export type Fact<T> = {
  value: T;
  provisional: boolean;
};

export type Treatment = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  featured: boolean;
};

export type HoursRow = {
  days: string;
  time: string;
};

export type Clinic = {
  name: Fact<string>;
  nameLines: Fact<readonly string[]>;
  floorLabel: Fact<string>;
  place: Fact<string>;
  level: Fact<string>;
  sector: Fact<string>;
  local: Fact<string>;
  addressLine: Fact<string>;
  street: Fact<string>;
  phoneDisplay: Fact<string>;
  phoneE164: Fact<string>;
  whatsappUrl: Fact<string>;
  hours: Fact<readonly HoursRow[]>;
  email: Fact<string>;
  map: Fact<{
    latitude: number;
    longitude: number;
    url: string;
  }>;
  facebookUrl: Fact<string>;
  parking: Fact<string>;
  treatments: Fact<readonly Treatment[]>;
};

export const clinic: Clinic = {
  name: {
    value: 'Dr. Melchor Fernández & Asociados',
    provisional: false,
  },
  nameLines: {
    value: ['Dr. Melchor', 'Fernández', '& Asociados'],
    provisional: false,
  },
  floorLabel: {
    value: 'Nivel 3 · Local 365',
    provisional: false,
  },
  place: {
    value: 'Plaza Central',
    provisional: false,
  },
  level: {
    value: '3',
    provisional: false,
  },
  sector: {
    value: 'C',
    provisional: false,
  },
  local: {
    value: '365',
    provisional: false,
  },
  addressLine: {
    value: 'Plaza Central, 3.er nivel, Sector C, local 365',
    provisional: false,
  },
  street: {
    value: '27 de Febrero esquina Winston Churchill, Piantini',
    provisional: true,
  },
  phoneDisplay: {
    value: '829-620-3389',
    provisional: false,
  },
  phoneE164: {
    value: '+18296203389',
    provisional: false,
  },
  whatsappUrl: {
    value: 'https://wa.me/18296203389',
    provisional: false,
  },
  hours: {
    value: [
      { days: 'Lunes a sábado', time: '9:00–18:00' },
      { days: 'Domingo', time: 'Cerrado' },
    ],
    provisional: true,
  },
  email: {
    value: 'dr.melchorfernandez1@gmail.com',
    provisional: true,
  },
  map: {
    value: {
      latitude: 18.46436,
      longitude: -69.93512,
      url: 'https://www.google.com/maps/search/?api=1&query=18.46436,-69.93512',
    },
    provisional: true,
  },
  facebookUrl: {
    value: 'https://facebook.com/110022188789270',
    provisional: true,
  },
  parking: {
    value: 'Parqueo del centro comercial',
    provisional: true,
  },
  treatments: {
    value: [
      {
        id: 'limpieza',
        name: 'Limpieza',
        summary:
          'Higiene y una revisión para ver en qué está la boca, antes de decidir cualquier otra cosa.',
        detail:
          'Se retira sarro y mancha blanda, y se revisa encía y piezas. Si hace falta otra cosa, se dice en esa misma visita. No se agenda un tratamiento a ciegas.\n\nEs el punto de partida habitual en la clínica de Plaza Central, Piantini.',
        featured: true,
      },
      {
        id: 'ortodoncia',
        name: 'Ortodoncia',
        summary:
          'Alineación para morder mejor. El plan se arma después de ver el caso, no desde una foto.',
        detail:
          'Sirve para alinear y para que la mordida cierre mejor. El aparato y el tiempo empiezan después de ver el caso en persona.',
        featured: true,
      },
      {
        id: 'implantes',
        name: 'Implantes',
        summary:
          'Reponer una pieza que ya no está. Primero se evalúa hueso, encía y el tiempo real del tratamiento.',
        detail:
          'Reponen una pieza ausente. Antes se mira hueso y encía. No es una decisión de foto ni de un precio publicado.',
        featured: true,
      },
      {
        id: 'blanqueamiento',
        name: 'Blanqueamiento',
        summary: 'Aclarar el tono del esmalte cuando el diente está sano.',
        detail:
          'Aclara el esmalte cuando el diente está sano. Si hay caries o la encía está inflamada, eso va primero.',
        featured: false,
      },
      {
        id: 'endodoncia',
        name: 'Endodoncia',
        summary: 'Tratar el interior del diente cuando la pulpa ya no da para dejarlo así.',
        detail:
          'La endodoncia trata el conducto del diente. Se indica con dolor, una caries profunda o una infección de la pulpa. La meta es conservar la pieza, no sacarla de entrada.\n\nEn la consulta se explica qué se vio y cuántas visitas hacen falta. Si el diente no se puede conservar, se dice antes de empezar.\n\nSe atiende en Plaza Central, Piantini, Santo Domingo: nivel 3, sector C, local 365.',
        featured: false,
      },
      {
        id: 'protesis',
        name: 'Prótesis',
        summary: 'Coronas, puentes y prótesis para recuperar forma y masticación.',
        detail:
          'Una corona cubre un diente debilitado. Un puente reemplaza una o más piezas apoyándose en las vecinas. Una prótesis removible repone varios dientes cuando un puente no alcanza.\n\nEl diseño sale de la mordida de esa persona, tomada en la consulta. No se elige de un molde genérico ni de una foto.\n\nLa clínica está en Plaza Central, 27 de Febrero esquina Winston Churchill, Piantini. El parqueo es el del centro comercial.',
        featured: false,
      },
      {
        id: 'extracciones',
        name: 'Extracciones',
        summary:
          'Cuando una pieza no se puede conservar, se explica el porqué antes de sacar nada.',
        detail:
          'Una extracción se indica cuando el diente está fracturado, muy destruido o no se puede tratar de otra forma. Antes se explica por qué, qué se va a hacer y cómo queda la zona.\n\nNo se saca una pieza para decidir después. Si luego hace falta reponerla con un implante o una prótesis, eso se plantea como otro paso.\n\nEl horario en Plaza Central es de lunes a sábado, de 9:00 a 18:00. El domingo está cerrado.',
        featured: false,
      },
      {
        id: 'odontopediatria',
        name: 'Odontopediatría',
        summary:
          'Cuidado dental para niños, con el tiempo que hace falta para que la visita no sea un susto.',
        detail:
          'La odontopediatría es la atención de niños: caries, encía, higiene y el cambio de dientes de leche. La visita dura lo que el niño necesita. El adulto entra con él.\n\nNo se apura el examen para terminar rápido. Si hay que volver, se dice al salir.\n\nLa consulta está en el local 365 de Plaza Central, Piantini, con el parqueo del centro comercial.',
        featured: false,
      },
    ],
    provisional: true,
  },
};

export function featuredTreatments(): readonly Treatment[] {
  return clinic.treatments.value.filter((treatment) => treatment.featured);
}

export function otherTreatments(): readonly Treatment[] {
  return clinic.treatments.value.filter((treatment) => !treatment.featured);
}

export function floorIndex(): string {
  return clinic.level.value.padStart(2, '0');
}

export function floorCompact(): string {
  return `N${clinic.level.value} · ${clinic.local.value}`;
}

export function sectorLocal(): string {
  return `${clinic.sector.value} · ${clinic.local.value}`;
}

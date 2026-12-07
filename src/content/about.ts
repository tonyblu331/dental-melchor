export const about = {
  id: 'nosotros',
  title: 'La consulta',
  lead: 'La consulta es del Dr. Melchor Fernández y su equipo, en Plaza Central. El trabajo es ver el caso, explicarlo y tratarlo con el tiempo que hace falta.',
  doctor: [
    'El Dr. Melchor Fernández atiende en el local 365, en el nivel 3, sector C. No hay una biografía de escaparate: el caso se ve en persona, y el plan se dice después de esa visita.',
    'Quien entra puede verlo a él o a un odontólogo de su equipo. El adulto acompaña si la visita es de un niño.',
  ],
  method: [
    'La primera cita mira encía, piezas y mordida. Lo que se encuentra se explica antes de empezar cualquier tratamiento.',
    'Limpieza, ortodoncia, implantes, blanqueamiento, endodoncia, prótesis y extracciones salen de esa revisión. No de una foto ni de un precio cerrado.',
  ],
  equipment: [
    {
      name: 'Sillón',
      text: 'La revisión y el tratamiento se hacen en el sillón de la consulta, con el tiempo de esa visita.',
    },
    {
      name: 'Radiografía',
      text: 'Sirve para ver lo que la mirada no alcanza: hueso, raíz y caries entre piezas.',
    },
    {
      name: 'Esterilización',
      text: 'El instrumental de cada paciente pasa por esterilización. No se reutiliza “como está”.',
    },
    {
      name: 'Material del caso',
      text: 'Higiene, ortodoncia, prótesis y endodoncia usan el material que pide ese diagnóstico, no un kit genérico.',
    },
  ],
} as const;

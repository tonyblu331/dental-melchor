import { clinic } from './clinic';

export const questions = [
  {
    id: 'primera',
    question: '¿Qué pasa en la primera visita?',
    answer:
      'Se revisan encía, piezas y mordida. Lo que se ve se dice en esa cita. Si hay un tratamiento, se explica antes de empezarlo. Nada arranca por una foto.',
  },
  {
    id: 'limpieza',
    question: '¿La limpieza incluye una revisión?',
    answer:
      'Sí. Se retira sarro y mancha, y se mira si hay algo que no puede esperar. Sirve para decidir el siguiente paso, no para vender uno.',
  },
  {
    id: 'ninos',
    question: '¿Cómo es la visita de un niño?',
    answer:
      'El adulto entra con él. El tiempo es el del niño, no el del reloj. Se miran caries, encía y el cambio de dientes de leche. La consulta está en el local 365 de Plaza Central, Piantini.',
  },
  {
    id: 'tratamientos',
    question: '¿Qué tratamientos hacen además de limpieza?',
    answer:
      'Ortodoncia, implantes, blanqueamiento, endodoncia, prótesis y extracciones. El plan se arma después de ver el caso en el local 365.',
  },
  {
    id: 'endodoncia',
    question: '¿La endodoncia es para sacar el diente?',
    answer:
      'No. Trata el conducto cuando hay dolor, una caries profunda o infección de la pulpa. La meta es conservar la pieza. Si no se puede, se dice antes.',
  },
  {
    id: 'llegar',
    question: '¿Dónde queda y hay parqueo?',
    answer: `${clinic.addressLine.value}. ${clinic.street.value}, Santo Domingo. ${clinic.parking.value}.`,
  },
  {
    id: 'horario',
    question: '¿Qué días abren?',
    answer: `${clinic.hours.value.map((row) => `${row.days}, ${row.time}`).join('. ')}.`,
  },
  {
    id: 'agenda',
    question: '¿Cómo dejo una cita?',
    answer: `Consulta, en la barra, abre el calendario. El mensaje sale por WhatsApp al ${clinic.phoneDisplay.value}. En ese chat también responde el asistente.`,
  },
] as const;

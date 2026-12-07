/** Range dashes and quotes. The em dash is not part of the house style. */
export const punctuation = {
  enDash: '–',
  quoteOpen: '«',
  quoteClose: '»',
} as const;

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

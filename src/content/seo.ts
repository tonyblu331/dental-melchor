import { clinic } from './clinic';

export function clinicJsonLd(): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: clinic.name.value,
    telephone: clinic.phoneE164.value,
    email: clinic.email.value,
    inLanguage: 'es',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${clinic.addressLine.value}, ${clinic.street.value}`,
      addressLocality: 'Santo Domingo',
      addressRegion: 'Distrito Nacional',
      addressCountry: 'DO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: clinic.map.value.latitude,
      longitude: clinic.map.value.longitude,
    },
    hasMap: clinic.map.value.url,
    areaServed: {
      '@type': 'City',
      name: 'Santo Domingo',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    availableService: clinic.treatments.value.map((treatment) => ({
      '@type': 'MedicalProcedure',
      name: treatment.name,
      description: treatment.summary,
    })),
    sameAs: [clinic.facebookUrl.value],
  });
}

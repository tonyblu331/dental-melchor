import { describe, expect, it } from 'vitest';
import { firstVisit } from './first-visit';
import { questions } from './faq';
import { floorCompact, floorIndex, clinic, featuredTreatments, otherTreatments } from './clinic';
import { heroLine, pageDescription } from './page';

describe('clinic content', () => {
  it('keeps the intake phone and WhatsApp link', () => {
    expect(clinic.phoneDisplay.value).toBe('829-620-3389');
    expect(clinic.phoneDisplay.provisional).toBe(false);
    expect(clinic.whatsappUrl.value).toBe('https://wa.me/18296203389');
    expect(clinic.whatsappUrl.provisional).toBe(false);
    expect(clinic.nameLines.value.join(' ')).toBe(clinic.name.value);
    expect(floorIndex()).toBe(clinic.level.value.padStart(2, '0'));
    expect(floorCompact()).toBe(`N${clinic.level.value} · ${clinic.local.value}`);
  });

  it('flags public-listing blanks and keeps the working treatment menu', () => {
    expect(clinic.street.provisional).toBe(true);
    expect(clinic.hours.provisional).toBe(true);
    expect(clinic.email.provisional).toBe(true);
    expect(clinic.map.provisional).toBe(true);
    expect(clinic.map.value.url).toContain('18.46436,-69.93512');
    expect(clinic.facebookUrl.provisional).toBe(true);
    expect(clinic.parking.provisional).toBe(true);
    expect(clinic.treatments.provisional).toBe(true);
    expect(featuredTreatments().map((treatment) => treatment.id)).toEqual([
      'limpieza',
      'ortodoncia',
      'implantes',
    ]);
    expect(otherTreatments().map((treatment) => treatment.id)).toEqual([
      'blanqueamiento',
      'endodoncia',
      'protesis',
      'extracciones',
      'odontopediatria',
    ]);
  });

  it('keeps the em dash out of public copy', () => {
    const copy = JSON.stringify({
      treatments: clinic.treatments.value,
      hero: heroLine(),
      description: pageDescription(),
      questions,
      firstVisit,
    });
    expect(copy).not.toContain('—');
  });
});

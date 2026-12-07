import { animate } from 'motion';
import { clinic } from '../content/clinic';
import { resumeScroll, stopScroll } from './scroll';

const ease = [0.23, 1, 0.32, 1] as const;

function reduced(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function iso(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function startBooking(): void {
  const root = document.querySelector<HTMLElement>('[data-booking]');
  const panel = root?.querySelector<HTMLElement>('[data-booking-panel]');
  const days = root?.querySelector<HTMLElement>('[data-booking-days]');
  const monthLabel = root?.querySelector<HTMLElement>('[data-booking-month]');
  const preview = root?.querySelector<HTMLElement>('[data-booking-preview]');
  const send = root?.querySelector<HTMLAnchorElement>('[data-booking-send]');
  if (!root || !panel || !days || !monthLabel || !preview || !send) return;

  const today = startOfToday();
  let cursor = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedDay: string | null = null;
  let selectedTime: string | null = null;
  let selectedTreatment: string | null = null;
  let lastFocus: HTMLElement | null = null;

  const monthFormat = new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric' });
  const dayFormat = new Intl.DateTimeFormat('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const paintMessage = (): void => {
    const bits = ['Hola. Quiero agendar una consulta'];
    if (selectedDay) {
      const [year, month, day] = selectedDay.split('-').map(Number);
      if (year && month && day) bits.push(`el ${dayFormat.format(new Date(year, month - 1, day))}`);
    }
    if (selectedTime) bits.push(`a las ${selectedTime}`);
    if (selectedTreatment) bits.push(`por ${selectedTreatment}`);
    const text = `${bits.join(' ')}.`;
    preview.textContent = text;
    const url = new URL(clinic.whatsappUrl.value);
    url.searchParams.set('text', text);
    send.href = url.toString();
  };

  const paintMonth = (): void => {
    const label = monthFormat.format(cursor);
    monthLabel.textContent = label.charAt(0).toLocaleUpperCase('es') + label.slice(1);
    days.replaceChildren();
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const lead = (first.getDay() + 6) % 7;
    const count = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();

    for (let index = 0; index < lead; index += 1) {
      const blank = document.createElement('span');
      blank.setAttribute('aria-hidden', 'true');
      days.append(blank);
    }

    for (let day = 1; day <= count; day += 1) {
      const date = new Date(cursor.getFullYear(), cursor.getMonth(), day);
      const button = document.createElement('button');
      const key = iso(date);
      const closed = date.getDay() === 0 || date < today;
      button.type = 'button';
      button.className =
        'press radius-inner aspect-square text-ui tabular-nums aria-pressed:bg-foreground aria-pressed:text-background disabled:opacity-30';
      button.textContent = String(day);
      button.disabled = closed;
      button.setAttribute('aria-pressed', key === selectedDay ? 'true' : 'false');
      button.setAttribute('aria-label', dayFormat.format(date));
      button.addEventListener('click', () => {
        selectedDay = key;
        paintMonth();
        paintMessage();
      });
      days.append(button);
    }

    const previous = root.querySelector<HTMLButtonElement>('[data-booking-prev]');
    if (previous) {
      const thisMonth =
        cursor.getFullYear() === today.getFullYear() && cursor.getMonth() === today.getMonth();
      previous.disabled = thisMonth;
    }
  };

  const open = (): void => {
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    root.hidden = false;
    stopScroll();
    paintMonth();
    paintMessage();
    if (!reduced()) {
      animate(root, { opacity: [0, 1] }, { duration: 0.2, ease });
      animate(panel, { opacity: [0, 1], scale: [0.98, 1] }, { duration: 0.2, ease });
    }
    panel.focus();
  };

  const close = (): void => {
    const finish = (): void => {
      root.hidden = true;
      resumeScroll();
      lastFocus?.focus();
    };
    if (reduced()) {
      finish();
      return;
    }
    void Promise.all([
      animate(root, { opacity: 0 }, { duration: 0.16, ease }).finished,
      animate(panel, { opacity: 0, scale: 0.98 }, { duration: 0.16, ease }).finished,
    ]).then(finish);
  };

  document.querySelectorAll<HTMLElement>('[data-book]').forEach((button) => {
    button.addEventListener('click', open);
  });

  root.addEventListener('click', (event) => {
    if (event.target === root) close();
  });

  root.querySelectorAll<HTMLElement>('[data-booking-close]').forEach((button) => {
    button.addEventListener('click', close);
  });

  root.querySelector<HTMLButtonElement>('[data-booking-prev]')?.addEventListener('click', () => {
    cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1);
    paintMonth();
  });

  root.querySelector<HTMLButtonElement>('[data-booking-next]')?.addEventListener('click', () => {
    cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
    paintMonth();
  });

  root.querySelectorAll<HTMLButtonElement>('[data-slot]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedTime = button.dataset.slot ?? null;
      root.querySelectorAll<HTMLButtonElement>('[data-slot]').forEach((item) => {
        item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
      });
      paintMessage();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-fee]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedTreatment = button.dataset.fee ?? null;
      root.querySelectorAll<HTMLButtonElement>('[data-fee]').forEach((item) => {
        item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
      });
      paintMessage();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !root.hidden) close();
  });

  paintMessage();
}

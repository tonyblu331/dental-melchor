import { animate, inView, stagger } from 'motion';
import { onScroll, resumeScroll, stopScroll } from './scroll';

const ease = [0.23, 1, 0.32, 1] as const;

function reduced(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function revealHero(): void {
  const bits = document.querySelectorAll('[data-hero-copy] > *');
  if (bits.length === 0 || reduced()) return;
  animate(bits, { opacity: [0, 1], y: [16, 0] }, { duration: 0.7, delay: stagger(0.08), ease });
}

function play(target: Element): void {
  if (reduced()) return;
  animate(target, { opacity: [0.45, 1] }, { duration: 0.16, ease });
}

function bindTreatments(): void {
  const root = document.querySelector('[data-consulta]');
  if (!root) return;
  const image = root.querySelector<HTMLImageElement>('[data-stage-image]');
  const name = root.querySelector<HTMLElement>('[data-stage-name]');
  const summary = root.querySelector<HTMLElement>('[data-stage-summary]');
  const more = root.querySelector<HTMLAnchorElement>('[data-stage-more]');
  if (!image || !name || !summary || !more) return;

  let generation = 0;

  root.querySelectorAll<HTMLButtonElement>('[data-treatment]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const nextImage = button.dataset.image;
      const nextName = button.dataset.name;
      const nextSummary = button.dataset.summary;
      const nextHref = button.dataset.href;
      if (!nextImage || !nextName || !nextSummary || !nextHref) return;

      root.querySelectorAll<HTMLButtonElement>('[data-treatment]').forEach((item) => {
        item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
      });

      const id = ++generation;
      void swapSlide(() => id === generation, image, name, summary, {
        image: nextImage,
        name: nextName,
        summary: nextSummary,
        href: nextHref,
        more,
      });
    });
  });
}

async function swapSlide(
  current: () => boolean,
  image: HTMLImageElement,
  name: HTMLElement,
  summary: HTMLElement,
  next: { image: string; name: string; summary: string; href: string; more: HTMLAnchorElement }
): Promise<void> {
  const words = [name, summary];
  if (!reduced()) {
    try {
      await Promise.all([
        animate(image, { opacity: [1, 0], x: [0, -28] }, { duration: 0.22, ease }).finished,
        animate(words, { opacity: [1, 0] }, { duration: 0.18, ease }).finished,
      ]);
    } catch {
      // A newer click replaced this fade.
    }
  }
  if (!current()) return;

  image.src = next.image;
  image.alt = `Imagen provisional para ${next.name}.`;
  name.textContent = next.name;
  summary.textContent = next.summary;
  next.more.href = next.href;
  if (reduced()) return;

  try {
    await image.decode();
  } catch {
    // Keep the swap even if the browser cannot decode the new source.
  }
  if (!current()) return;

  animate(image, { opacity: [0, 1], x: [28, 0] }, { duration: 0.28, ease });
  animate(words, { opacity: [0, 1] }, { duration: 0.24, ease });
}

function bindFaq(): void {
  const root = document.querySelector('[data-faq]');
  if (!root) return;

  root.querySelectorAll<HTMLButtonElement>('[data-accordion]').forEach((button) => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.getAttribute('aria-controls') ?? '');
      if (!panel) return;
      const open = button.getAttribute('aria-expanded') === 'true';

      root.querySelectorAll<HTMLButtonElement>('[data-accordion]').forEach((item) => {
        item.setAttribute('aria-expanded', 'false');
        document
          .getElementById(item.getAttribute('aria-controls') ?? '')
          ?.removeAttribute('data-open');
      });

      if (!open) {
        button.setAttribute('aria-expanded', 'true');
        panel.setAttribute('data-open', 'true');
      }
    });
  });
}

function bindPreview(): void {
  const menu = document.querySelector('[data-treat-menu]');
  if (!menu) return;
  const image = menu.querySelector<HTMLImageElement>('[data-preview-image]');
  const name = menu.querySelector<HTMLElement>('[data-preview-name]');
  const text = menu.querySelector<HTMLElement>('[data-preview-text]');
  if (!image || !name || !text) return;

  menu.querySelectorAll<HTMLAnchorElement>('[data-preview]').forEach((link) => {
    link.addEventListener('mouseenter', () => {
      const nextImage = link.dataset.image;
      const nextName = link.dataset.name;
      const nextSummary = link.dataset.summary;
      if (!nextImage || !nextName || !nextSummary || image.src.endsWith(nextImage)) return;
      image.src = nextImage;
      image.alt = `Imagen provisional para ${nextName}.`;
      name.textContent = nextName;
      text.textContent = nextSummary;
      play(image);
      play(text);
    });
  });
}

function bindRise(): void {
  const lines = document.querySelectorAll('[data-rise]');
  if (lines.length === 0 || reduced()) return;
  inView(lines, (element) => {
    animate(element, { opacity: [0, 1], y: [14, 0] }, { duration: 0.4, ease });
  });
}

function bindEdges(): void {
  const rows = document.querySelectorAll<HTMLElement>('[data-edge]');
  if (rows.length === 0) return;

  const paint = (row: HTMLElement): void => {
    const extra = row.scrollWidth - row.clientWidth;
    if (extra <= 1) {
      delete row.dataset.edgeFade;
      return;
    }
    const before = row.scrollLeft > 2;
    const after = row.scrollLeft < extra - 2;
    if (before && after) row.dataset.edgeFade = 'both';
    else if (after) row.dataset.edgeFade = 'start';
    else if (before) row.dataset.edgeFade = 'end';
    else delete row.dataset.edgeFade;
  };

  rows.forEach((row) => {
    paint(row);
    row.addEventListener('scroll', () => paint(row), { passive: true });
    new ResizeObserver(() => paint(row)).observe(row);
  });
}

function bindFill(): void {
  const nodes = document.querySelectorAll<HTMLElement>('[data-fill]');
  if (nodes.length === 0 || reduced()) return;

  const words: HTMLElement[] = [];
  nodes.forEach((node) => {
    const parts = node.textContent?.trim().split(/\s+/).filter(Boolean) ?? [];
    const fragment = document.createDocumentFragment();
    parts.forEach((part, index) => {
      if (index > 0) fragment.append(document.createTextNode(' '));
      const word = document.createElement('span');
      word.dataset.fillWord = '';
      word.textContent = part;
      fragment.append(word);
      words.push(word);
    });
    node.replaceChildren(fragment);
  });

  const paint = (): void => {
    const view = window.innerHeight;
    const enter = view * 0.64;
    const done = view * 0.46;
    words.forEach((word) => {
      const top = word.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, (enter - top) / (enter - done)));
      word.style.setProperty('--fill', progress.toFixed(3));
    });
  };

  paint();
  onScroll(paint);
  window.addEventListener('scroll', paint, { passive: true });
}

function bindMenu(): void {
  const openButton = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const drawer = document.querySelector<HTMLElement>('[data-menu]');
  if (!openButton || !drawer) return;
  const closeButton = drawer.querySelector<HTMLButtonElement>('[data-menu-close]');

  const setOpen = (open: boolean): void => {
    if (open) {
      drawer.hidden = false;
      openButton.setAttribute('aria-expanded', 'true');
      document.documentElement.setAttribute('data-menu-open', 'true');
      stopScroll();
      if (!reduced()) drawer.getBoundingClientRect();
      drawer.setAttribute('data-open', 'true');
      closeButton?.focus();
      return;
    }

    drawer.removeAttribute('data-open');
    openButton.setAttribute('aria-expanded', 'false');
    document.documentElement.removeAttribute('data-menu-open');
    resumeScroll();
    if (reduced()) {
      drawer.hidden = true;
      return;
    }
    drawer.addEventListener(
      'transitionend',
      (event) => {
        if (event.target !== drawer || event.propertyName !== 'transform') return;
        if (drawer.hasAttribute('data-open')) return;
        drawer.hidden = true;
      },
      { once: true }
    );
  };

  openButton.addEventListener('click', () => {
    setOpen(true);
  });
  closeButton?.addEventListener('click', () => {
    setOpen(false);
  });
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      setOpen(false);
    });
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) setOpen(false);
  });
}

function bindFooter(): void {
  const footer = document.querySelector<HTMLElement>('footer');
  if (!footer || reduced()) return;

  const paint = (): void => {
    const view = window.innerHeight;
    const remain = document.documentElement.scrollHeight - view - window.scrollY;
    const distance = footer.offsetTop - window.scrollY - view;
    if (footer.offsetTop <= view || distance > 0) {
      footer.style.transform = '';
      return;
    }
    const entered = -distance;
    const rising = Math.min(view * 0.14, entered * 0.12);
    const y = Math.min(rising, Math.max(0, remain));
    if (y < 1) footer.style.transform = '';
    else footer.style.transform = `translate3d(0, ${(-y).toFixed(1)}px, 0)`;
  };

  paint();
  onScroll(paint);
  window.addEventListener('scroll', paint, { passive: true });
}

function bindNav(): void {
  const header = document.querySelector<HTMLElement>('[data-nav]');
  const hero = document.getElementById('inicio');
  if (!header) return;

  const paint = (): void => {
    const solid = !hero || window.scrollY > 40;
    if (solid) header.setAttribute('data-solid', 'true');
    else header.removeAttribute('data-solid');
  };

  paint();
  onScroll(paint);
  window.addEventListener('scroll', paint, { passive: true });
}

export function startMotion(): void {
  revealHero();
  bindRise();
  bindTreatments();
  bindFaq();
  bindPreview();
  bindEdges();
  bindFill();
  bindMenu();
  bindNav();
  bindFooter();
}

import Lenis from 'lenis';

/** Ease-out along a parabola: 1 - (1 - t)². */
const parabola = (progress: number): number => 1 - (1 - progress) ** 2;

const duration = 1.15;

let lenis: Lenis | undefined;

export function startScroll(): void {
  lenis = new Lenis({
    autoRaf: true,
    duration,
    easing: parabola,
    anchors: {
      offset: -104,
      duration,
      easing: parabola,
    },
  });
}

export function scrollTo(target: HTMLElement): void {
  if (!lenis) {
    target.scrollIntoView();
    return;
  }
  lenis.scrollTo(target, { offset: -104, duration, easing: parabola });
}

export function onScroll(listener: () => void): void {
  lenis?.on('scroll', listener);
}

export function stopScroll(): void {
  lenis?.stop();
}

export function resumeScroll(): void {
  lenis?.start();
}

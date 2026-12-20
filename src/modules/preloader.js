/**
 * Preloader Module
 * Short 000 -> 100 numeric counter that wipes away via clip-path
 * to reveal the hero section, then invokes the onComplete callback.
 */
import gsap from 'gsap';

export function initPreloader(onComplete) {
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');

  if (!preloader || !counterEl) {
    document.body.classList.remove('is-locked');
    onComplete?.();
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    preloader.remove();
    document.body.classList.remove('is-locked');
    onComplete?.();
    return;
  }

  const state = { value: 0 };

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.classList.remove('is-locked');
      preloader.remove();
    }
  });

  tl.to(state, {
    value: 100,
    duration: 1.05,
    ease: 'power2.inOut',
    onUpdate: () => {
      counterEl.textContent = String(Math.round(state.value)).padStart(3, '0');
    }
  })
    .to(
      preloader,
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.75,
        ease: 'power4.inOut',
        onStart: () => {
          onComplete?.();
        }
      },
      '+=0.12'
    );
}

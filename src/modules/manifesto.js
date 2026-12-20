/**
 * Manifesto Module
 * Splits statement into individual word spans and illuminates them
 * sequentially as the user scrolls through the section.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initManifesto() {
  const textEl = document.getElementById('manifesto-text');
  if (!textEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rawText = textEl.textContent.trim();
  const words = rawText.split(/\s+/);

  textEl.innerHTML = words
    .map((word) => `<span class="manifesto__word">${word}</span>`)
    .join(' ');

  const wordEls = textEl.querySelectorAll('.manifesto__word');

  if (prefersReduced) {
    gsap.set(wordEls, { opacity: 1 });
    return;
  }

  gsap.fromTo(
    wordEls,
    { opacity: 0.18 },
    {
      opacity: 1,
      stagger: 0.04,
      ease: 'none',
      scrollTrigger: {
        trigger: textEl,
        start: 'top 78%',
        end: 'bottom 42%',
        scrub: 0.6
      }
    }
  );
}

/**
 * Footer & Final CTA Module
 * Subtle entrance reveal for the final call to action.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initFooter() {
  const ctaSection = document.getElementById('final-cta');
  const link = ctaSection?.querySelector('.final-cta__link');
  if (!ctaSection || !link) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  gsap.fromTo(
    link,
    { opacity: 0, y: 36 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ctaSection,
        start: 'top 82%',
        once: true
      }
    }
  );
}

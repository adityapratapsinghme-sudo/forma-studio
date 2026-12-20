/**
 * Membership Module
 * Subtle staggered scroll-in reveal for the open hairline 3-tier layout.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMembership() {
  const section = document.getElementById('membership');
  const tiers = section?.querySelectorAll('.tier');
  if (!section || !tiers?.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  gsap.fromTo(
    tiers,
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 76%',
        once: true
      }
    }
  );
}

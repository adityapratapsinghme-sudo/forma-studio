/**
 * The Space Module
 * Asymmetric gallery with clip-path reveals and varied parallax speeds.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSpace() {
  const spaceSection = document.getElementById('space');
  if (!spaceSection) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const items = spaceSection.querySelectorAll('.space__item');

  if (prefersReduced) return;

  items.forEach((item) => {
    const media = item.querySelector('.clip-reveal');
    const speed = parseFloat(item.getAttribute('data-speed') || '0');

    if (media) {
      gsap.fromTo(
        media,
        { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.3 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true
          }
        }
      );
    }

    // Parallax only on desktop non-touch devices
    if (!isTouch && speed !== 0) {
      gsap.to(item, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: spaceSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }
  });
}

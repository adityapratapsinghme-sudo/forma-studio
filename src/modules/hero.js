/**
 * Hero Module
 * - Masked line-by-line headline reveal (triggered after preloader).
 * - Magnetic "Book a session" button using gsap.quickTo (desktop only).
 * - Subtle hero image parallax on scroll.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initHero() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  const lineInners = hero.querySelectorAll('.line-inner');
  const topMeta = hero.querySelectorAll('.hero__top-meta .label');
  const bottomItems = hero.querySelectorAll('.hero__subcopy, .btn-magnetic');
  const heroImg = hero.querySelector('.hero__img');
  const magneticBtn = hero.querySelector('.btn-magnetic');

  // Set initial hidden states for reveal
  if (!prefersReduced) {
    gsap.set(lineInners, { yPercent: 110 });
    gsap.set([topMeta, bottomItems], { opacity: 0, y: 18 });
  }

  // Hero scroll parallax on desktop
  if (!prefersReduced && !isTouch && heroImg) {
    gsap.to(heroImg, {
      yPercent: 14,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // Magnetic button effect (desktop only)
  if (!prefersReduced && !isTouch && magneticBtn) {
    const xTo = gsap.quickTo(magneticBtn, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(magneticBtn, 'y', { duration: 0.45, ease: 'power3.out' });

    magneticBtn.addEventListener('mousemove', (e) => {
      const rect = magneticBtn.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      xTo(relX * 0.28);
      yTo(relY * 0.28);
    });

    magneticBtn.addEventListener('mouseleave', () => {
      xTo(0);
      yTo(0);
    });
  }

  // Returned trigger called when preloader finishes wiping
  return function playHeroReveal() {
    if (prefersReduced) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to(lineInners, {
      yPercent: 0,
      duration: 0.95,
      stagger: 0.1
    })
      .to(
        topMeta,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08
        },
        '-=0.65'
      )
      .to(
        bottomItems,
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1
        },
        '-=0.55'
      );
  };
}

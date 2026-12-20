/**
 * Programs Module
 * Desktop (>= 900px): Pinned horizontal scroll across 4 program panels.
 * Mobile (< 900px): Clean vertical stack with subtle entrance animations.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initPrograms() {
  const pinWrap = document.getElementById('programs-pin');
  const track = document.getElementById('programs-track');
  const panels = track?.querySelectorAll('.program-panel');

  if (!pinWrap || !track || !panels?.length) return;

  const mm = gsap.matchMedia();

  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

    const tween = gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: pinWrap,
        start: 'top top',
        end: () => `+=${getScrollDistance()}`,
        pin: true,
        scrub: 0.85,
        invalidateOnRefresh: true,
        anticipatePin: 1
      }
    });

    return () => {
      tween.kill();
      gsap.set(track, { clearProps: 'transform' });
    };
  });

  mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
    panels.forEach((panel) => {
      gsap.fromTo(
        panel,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: panel,
            start: 'top 85%',
            once: true
          }
        }
      );
    });
  });
}

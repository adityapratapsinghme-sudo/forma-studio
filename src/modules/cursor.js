/**
 * Custom Cursor Module
 * Desktop-only custom cursor that follows pointer with quickTo
 * and expands/labels on interactive elements.
 */
import gsap from 'gsap';

export function initCursor() {
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cursor = document.getElementById('cursor');
  const cursorLabel = document.getElementById('cursor-label');

  if (!cursor || !cursorLabel || isTouch || prefersReduced) {
    return;
  }

  document.body.classList.add('has-custom-cursor');

  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3.out' });

  let isVisible = false;

  window.addEventListener('mousemove', (e) => {
    if (!isVisible) {
      isVisible = true;
      cursor.classList.add('is-visible');
    }
    xTo(e.clientX);
    yTo(e.clientY);
  });

  document.addEventListener('mouseleave', () => {
    isVisible = false;
    cursor.classList.remove('is-visible');
  });

  // Hover states for links, buttons, and data-cursor elements
  const interactiveSelector = 'a, button, [data-cursor]';

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (!target) return;

    const label = target.getAttribute('data-cursor') || '';
    cursor.classList.add('is-active');
    if (label) {
      cursor.classList.add('has-label');
      cursorLabel.textContent = label;
    }
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (!target) return;
    if (e.relatedTarget && target.contains(e.relatedTarget)) return;

    cursor.classList.remove('is-active', 'has-label');
    cursorLabel.textContent = '';
  });
}

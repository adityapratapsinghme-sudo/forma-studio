/**
 * Coaches Module
 * - Desktop: Hovering a coach row reveals and smoothly tracks a floating portrait.
 * - Mobile / Touch / Keyboard: Clicking a row toggles the inline bio & portrait.
 */
import gsap from 'gsap';

export function initCoaches() {
  const section = document.getElementById('coaches');
  const floating = document.getElementById('coach-floating');
  const floatingImg = document.getElementById('coach-floating-img');
  const rows = section?.querySelectorAll('.coach-row');

  if (!section || !rows?.length) return;

  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Desktop floating portrait cursor-follow
  if (!isTouch && floating && floatingImg) {
    const xTo = gsap.quickTo(floating, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(floating, 'y', { duration: 0.45, ease: 'power3.out' });

    const listWrap = section.querySelector('.coaches__wrap');
    listWrap?.addEventListener('mousemove', (e) => {
      const rect = listWrap.getBoundingClientRect();
      xTo(e.clientX - rect.left - floating.offsetWidth / 2);
      yTo(e.clientY - rect.top - floating.offsetHeight / 2);
    });

    rows.forEach((row) => {
      const imgSrc = row.getAttribute('data-coach-img');

      row.addEventListener('mouseenter', () => {
        if (imgSrc && floatingImg.getAttribute('src') !== imgSrc) {
          floatingImg.setAttribute('src', imgSrc);
        }
        floating.classList.add('is-active');
      });

      row.addEventListener('mouseleave', () => {
        floating.classList.remove('is-active');
      });
    });
  }

  // Accordion expand/collapse (works on mobile & via keyboard on all viewports)
  rows.forEach((row) => {
    const trigger = row.querySelector('.coach-row__trigger');
    const panel = row.querySelector('.coach-row__panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close other open panels
      rows.forEach((otherRow) => {
        if (otherRow === row) return;
        const otherBtn = otherRow.querySelector('.coach-row__trigger');
        const otherPanel = otherRow.querySelector('.coach-row__panel');
        otherBtn?.setAttribute('aria-expanded', 'false');
        otherRow.classList.remove('is-open');
        if (otherPanel) otherPanel.hidden = true;
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      row.classList.toggle('is-open', !isExpanded);
      panel.hidden = isExpanded;

      if (!isExpanded && !prefersReduced) {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        );
      }
    });
  });
}

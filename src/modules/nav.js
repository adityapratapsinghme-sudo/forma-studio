/**
 * Navigation Module
 * - Hides header on scroll down, reveals on scroll up.
 * - Full-screen overlay menu with staggered link reveal & keyboard/Escape support.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis } from './smoothScroll.js';

gsap.registerPlugin(ScrollTrigger);

export function initNav() {
  const header = document.getElementById('site-nav');
  const toggleBtn = document.getElementById('nav-toggle');
  const overlay = document.getElementById('nav-overlay');
  const toggleText = toggleBtn?.querySelector('.site-nav__toggle-text');
  const links = overlay?.querySelectorAll('.nav-overlay__link');
  const footerCols = overlay?.querySelectorAll('.nav-overlay__footer > div');

  if (!header || !toggleBtn || !overlay) return;

  let isOpen = false;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hide on scroll down, show on scroll up
  ScrollTrigger.create({
    start: 'top top',
    end: 99999,
    onUpdate: (self) => {
      if (isOpen) return;
      if (self.scroll() < 80) {
        header.classList.remove('is-hidden');
        return;
      }
      if (self.direction === 1) {
        header.classList.add('is-hidden');
      } else if (self.direction === -1) {
        header.classList.remove('is-hidden');
      }
    }
  });

  function openMenu() {
    isOpen = true;
    toggleBtn.setAttribute('aria-expanded', 'true');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    document.body.classList.add('is-locked');
    getLenis()?.stop();
    if (toggleText) toggleText.textContent = 'Close';

    if (prefersReduced) return;

    gsap.killTweensOf([overlay, links, footerCols]);
    gsap.fromTo(
      overlay,
      { clipPath: 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power4.inOut' }
    );
    if (links?.length) {
      gsap.fromTo(
        links,
        { yPercent: 60, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          delay: 0.2,
          ease: 'power3.out'
        }
      );
    }
    if (footerCols?.length) {
      gsap.fromTo(
        footerCols,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, delay: 0.35, ease: 'power3.out' }
      );
    }
  }

  function closeMenu() {
    isOpen = false;
    toggleBtn.setAttribute('aria-expanded', 'false');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    getLenis()?.start();
    if (toggleText) toggleText.textContent = 'Menu';

    if (prefersReduced) {
      overlay.classList.remove('is-open');
      return;
    }

    gsap.to(overlay, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.55,
      ease: 'power4.inOut',
      onComplete: () => {
        overlay.classList.remove('is-open');
      }
    });
  }

  toggleBtn.addEventListener('click', () => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when clicking a nav link
  links?.forEach((link) => {
    link.addEventListener('click', () => {
      if (isOpen) closeMenu();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

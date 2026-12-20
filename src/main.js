/**
 * FORMA — Main Entry Point
 * Initializes styles, smooth scroll, cursor, preloader, navigation,
 * all page sections, and resize ScrollTrigger refresh.
 */
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSmoothScroll } from './modules/smoothScroll.js';
import { initCursor } from './modules/cursor.js';
import { initPreloader } from './modules/preloader.js';
import { initNav } from './modules/nav.js';
import { initHero } from './modules/hero.js';
import { initManifesto } from './modules/manifesto.js';
import { initPrograms } from './modules/programs.js';
import { initSpace } from './modules/space.js';
import { initCoaches } from './modules/coaches.js';
import { initMembership } from './modules/membership.js';
import { initTestimonials } from './modules/testimonials.js';
import { initFooter } from './modules/footer.js';

function bootstrap() {
  initSmoothScroll();
  initCursor();
  initNav();

  const playHeroReveal = initHero();
  initPreloader(() => {
    playHeroReveal?.();
  });

  initManifesto();
  initPrograms();
  initSpace();
  initCoaches();
  initMembership();
  initTestimonials();
  initFooter();

  // Refresh ScrollTrigger cleanly on debounced resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

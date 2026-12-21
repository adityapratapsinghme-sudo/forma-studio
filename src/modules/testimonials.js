/**
 * Testimonials Module
 * Single large editorial quote at a time with smooth GSAP transitions
 * and keyboard/button navigation.
 */
import gsap from 'gsap';

const QUOTES = [
  {
    text: '“JUST FIT PRO stripped away everything theatrical about modern fitness. Within six months my deadlift climbed forty kilos and my resting heart rate dropped eight beats.”',
    author: 'Julian K. — Architectural Partner, Member since 2024'
  },
  {
    text: '“It feels closer to a quiet atelier than a gym. The coaching is surgical, the equipment is calibrated, and nobody is looking at their phone.”',
    author: 'Nadia V. — Principal Cellist, Member since 2024'
  },
  {
    text: '“The contrast suite and force-plate diagnostics rebuilt my knee after two years of failed rehab. Every detail here respects your time and focus.”',
    author: 'Devon R. — Industrial Designer, Member since 2025'
  }
];

export function initTestimonials() {
  const quoteEl = document.getElementById('quote-text');
  const authorEl = document.getElementById('quote-author');
  const counterEl = document.getElementById('quote-counter');
  const prevBtn = document.getElementById('quote-prev');
  const nextBtn = document.getElementById('quote-next');

  if (!quoteEl || !authorEl || !counterEl || !prevBtn || !nextBtn) return;

  let index = 0;
  let isAnimating = false;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderQuote(nextIndex, direction = 1) {
    if (isAnimating) return;
    index = (nextIndex + QUOTES.length) % QUOTES.length;
    const item = QUOTES[index];
    counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(QUOTES.length).padStart(2, '0')}`;

    if (prefersReduced) {
      quoteEl.textContent = item.text;
      authorEl.textContent = item.author;
      return;
    }

    isAnimating = true;
    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating = false;
      }
    });

    tl.to([quoteEl, authorEl], {
      opacity: 0,
      y: -14 * direction,
      duration: 0.35,
      ease: 'power2.in'
    })
      .call(() => {
        quoteEl.textContent = item.text;
        authorEl.textContent = item.author;
      })
      .fromTo(
        [quoteEl, authorEl],
        { opacity: 0, y: 18 * direction },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power3.out'
        }
      );
  }

  prevBtn.addEventListener('click', () => renderQuote(index - 1, -1));
  nextBtn.addEventListener('click', () => renderQuote(index + 1, 1));
}

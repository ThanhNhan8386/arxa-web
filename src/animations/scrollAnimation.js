import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wire up all scroll-triggered animations.
 * Called once after DOM is ready.
 */
export function initScrollAnimations() {
  // ── Generic .reveal elements (fallback for non-GSAP reveals) ──
  const revealEls = document.querySelectorAll('.reveal');
  revealEls.forEach(el => {
    const isLeft  = el.classList.contains('reveal-left');
    const isRight = el.classList.contains('reveal-right');
    const isScale = el.classList.contains('reveal-scale');

    const fromVars = { opacity: 0, duration: 0.8, ease: 'power2.out' };
    if (isLeft)  fromVars.x = -50;
    else if (isRight) fromVars.x = 50;
    else if (isScale) fromVars.scale = 0.92;
    else fromVars.y = 40;

    // Delay from class
    const delayMatch = [...el.classList].find(c => c.startsWith('reveal-delay-'));
    if (delayMatch) fromVars.delay = parseInt(delayMatch.split('-').pop()) * 0.1;

    gsap.from(el, {
      ...fromVars,
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ── Metrics counter animation ──
  animateCounters();

  // ── Services cards stagger ──
  gsap.from('.service-card', {
    y: 50, opacity: 0, duration: 0.7,
    stagger: 0.12, ease: 'power2.out',
    scrollTrigger: { trigger: '#services-grid', start: 'top 85%' }
  });

  // ── Why cards stagger ──
  gsap.from('.why-card', {
    y: 40, opacity: 0, duration: 0.6,
    stagger: 0.1, ease: 'power2.out',
    scrollTrigger: { trigger: '#why-grid', start: 'top 85%' }
  });

  // ── Process steps stagger ──
  gsap.from('.step-card', {
    y: 40, opacity: 0, duration: 0.6,
    stagger: 0.15, ease: 'power2.out',
    scrollTrigger: { trigger: '#process-steps', start: 'top 85%' }
  });

  // ── Team cards stagger ──
  gsap.from('.team-card', {
    y: 40, opacity: 0, scale: 0.95, duration: 0.6,
    stagger: 0.1, ease: 'back.out(1.4)',
    scrollTrigger: { trigger: '#team-grid', start: 'top 85%' }
  });

  // ── News cards stagger ──
  gsap.from('.news-card', {
    y: 40, opacity: 0, duration: 0.6,
    stagger: 0.12, ease: 'power2.out',
    scrollTrigger: { trigger: '#news-grid', start: 'top 85%' }
  });

  // ── Section headers ──
  document.querySelectorAll('.section-header').forEach(header => {
    gsap.from(header.children, {
      y: 30, opacity: 0, duration: 0.7,
      stagger: 0.12, ease: 'power2.out',
      scrollTrigger: { trigger: header, start: 'top 88%' }
    });
  });

  // ── About section ──
  gsap.from('.about-visual', {
    x: -60, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '.about-inner', start: 'top 80%' }
  });
  gsap.from('.about-content > *', {
    x: 40, opacity: 0, duration: 0.7,
    stagger: 0.1, ease: 'power2.out',
    scrollTrigger: { trigger: '.about-inner', start: 'top 80%' }
  });

  // ── Contact ──
  gsap.from('.contact-info > *', {
    x: -40, opacity: 0, duration: 0.7,
    stagger: 0.1, ease: 'power2.out',
    scrollTrigger: { trigger: '.contact-inner', start: 'top 80%' }
  });
  gsap.from('.contact-form-wrap', {
    x: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: '.contact-inner', start: 'top 80%' }
  });
}

// ── Animated counters ──
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate() {
            el.textContent = Math.round(this.targets()[0].val) + suffix;
          }
        });
      }
    });
  });
}

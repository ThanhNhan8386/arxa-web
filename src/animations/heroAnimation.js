import { gsap } from 'gsap';

/**
 * GSAP timeline for hero section entrance animation.
 * Runs once on page load.
 */
export function runHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Badge
  tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.5 })

  // Title words stagger
  .from('.hero-title', { y: 30, opacity: 0, duration: 0.6 }, '-=0.2')

  // Subtitle
  .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')

  // CTA buttons
  .from('.hero-ctas .btn', {
    y: 15, opacity: 0, duration: 0.4,
    stagger: 0.1
  }, '-=0.2')

  // Stats
  .from('.hero-stat', {
    y: 15, opacity: 0, duration: 0.4,
    stagger: 0.08
  }, '-=0.15')

  // Globe visual
  .from('.hero-visual', { x: 40, opacity: 0, duration: 0.7 }, '-=0.8')

  // Globe rings spin-in
  .from('.globe-ring', {
    scale: 0, opacity: 0, duration: 0.6,
    stagger: 0.1, transformOrigin: 'center center'
  }, '-=0.5')

  // Globe core
  .from('.globe-core', { scale: 0, opacity: 0, duration: 0.4 }, '-=0.3')

  // Floating cards
  .from('.float-card', {
    y: 15, opacity: 0, duration: 0.4,
    stagger: 0.15
  }, '-=0.2');

  // Continuous globe ring rotation
  gsap.to('.r1', { rotation: 360, duration: 22, repeat: -1, ease: 'none', transformOrigin: 'center center' });
  gsap.to('.r2', { rotation: -360, duration: 16, repeat: -1, ease: 'none', transformOrigin: 'center center' });
  gsap.to('.r3', { rotation: 360, duration: 10, repeat: -1, ease: 'none', transformOrigin: 'center center' });

  // Globe core pulse
  gsap.to('.globe-inner', {
    scale: 1.06, duration: 2,
    repeat: -1, yoyo: true, ease: 'sine.inOut'
  });

  // Hero shapes float
  gsap.to('.s1', { y: -20, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.s2', { y: 16, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.s3', { y: -12, x: 8, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  // Scroll hint fade
  gsap.from('.hero-scroll-hint', { opacity: 0, y: 10, duration: 1, delay: 2.5 });
  gsap.to('.scroll-line', {
    scaleY: 0.3, duration: 1.2,
    repeat: -1, yoyo: true, ease: 'sine.inOut',
    transformOrigin: 'top center'
  });

  return tl;
}

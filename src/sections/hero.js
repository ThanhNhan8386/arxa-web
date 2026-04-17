// Hero section dynamic elements (globe dots pulse, floating cards)
export function initHero() {
  // Animate globe rings via CSS — handled in heroAnimation.js
  // Animate floating cards subtle drift
  const cards = document.querySelectorAll('.float-card');
  cards.forEach((card, i) => {
    let t = i * Math.PI; // offset phase
    const base = card.getBoundingClientRect();
    void base; // suppress lint

    function drift() {
      t += 0.008;
      const y = Math.sin(t) * 10;
      const x = Math.cos(t * 0.7) * 4;
      card.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(drift);
    }
    drift();
  });

  // Globe dots pulse
  const dots = document.querySelectorAll('.globe-dot');
  dots.forEach((dot, i) => {
    dot.style.animationDelay = `${i * 0.4}s`;
    dot.style.animation = 'dotPulse 2.5s ease-in-out infinite';
  });
}

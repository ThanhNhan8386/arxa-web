// About section is rendered statically in HTML.
// This module handles any dynamic behaviour for the about section.

export function initAbout() {
  // Animate the about image pattern on hover
  const imgBg = document.querySelector('.about-img-bg');
  if (!imgBg) return;

  imgBg.addEventListener('mousemove', (e) => {
    const rect = imgBg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    imgBg.style.background = `radial-gradient(circle at ${x}% ${y}%, #1a5cbf 0%, #062a6e 100%)`;
  });

  imgBg.addEventListener('mouseleave', () => {
    imgBg.style.background = '';
  });
}

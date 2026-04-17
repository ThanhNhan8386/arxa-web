import './style.css';

import Lenis from 'lenis';
import { runHeroAnimation }    from './animations/heroAnimation.js';
import { initScrollAnimations } from './animations/scrollAnimation.js';
import { initParticles }        from './animations/particles.js';
import { renderServices }       from './sections/services.js';
import { initAbout }            from './sections/about.js';
import { initHero }             from './sections/hero.js';
import { initContact }          from './sections/contact.js';
import { renderNews }           from './sections/news.js';

/* ── Smooth scroll (Lenis) ── */
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* ── Sticky header ── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Mobile hamburger ── */
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');
hamburger?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('.nav-link, .nav-cta').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    hamburger?.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
  });
});

/* ── Render dynamic sections ── */
try {
  console.log('Rendering services...');
  renderServices();
  console.log('✓ Services rendered');
} catch (e) {
  console.error('Services error:', e);
}

try {
  console.log('Rendering why cards...');
  renderWhyCards();
  console.log('✓ Why cards rendered');
} catch (e) {
  console.error('Why cards error:', e);
}

try {
  console.log('Rendering process steps...');
  renderProcessSteps();
  console.log('✓ Process steps rendered');
} catch (e) {
  console.error('Process steps error:', e);
}

try {
  console.log('Rendering team...');
  renderTeam();
  console.log('✓ Team rendered');
} catch (e) {
  console.error('Team error:', e);
}

try {
  console.log('Rendering news...');
  renderNews();
  console.log('✓ News rendered');
} catch (e) {
  console.error('News error:', e);
}

/* ── Init sections ── */
try {
  initHero();
  console.log('✓ Hero initialized');
} catch (e) {
  console.error('Hero error:', e);
}

try {
  initAbout();
  console.log('✓ About initialized');
} catch (e) {
  console.error('About error:', e);
}

try {
  initContact();
  console.log('✓ Contact initialized');
} catch (e) {
  console.error('Contact error:', e);
}

/* ── Animations ── */
// Only Hero animations - all other animations disabled for performance
try {
  runHeroAnimation();
  console.log('✓ Hero animation started');
} catch (e) {
  console.error('Hero animation error:', e);
}

// Particles and scroll animations disabled
console.log('⚡ Other animations disabled for faster loading');

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      active?.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

/* ============================================================
   WHY CHOOSE US
   ============================================================ */
function renderWhyCards() {
  const grid = document.getElementById('why-grid');
  if (!grid) return;
  const items = [
    { icon: '⚖️', title: 'Regulatory Compliance', desc: 'Full adherence to FDA, EMA, and local regulatory frameworks across every market we operate in.' },
    { icon: '🌐', title: 'Global Network',         desc: 'Established partnerships with distributors, hospitals, and healthcare providers in 40+ countries.' },
    { icon: '🔗', title: 'Trusted Supply Chain',   desc: 'Cold-chain certified logistics with end-to-end traceability and quality assurance at every step.' },
    { icon: '🤝', title: 'Strategic Partnerships', desc: 'Long-term relationships built on transparency, shared goals, and mutual growth in healthcare.' }
  ];
  grid.innerHTML = items.map((item, i) => `
    <div class="why-card reveal reveal-delay-${i}" role="article">
      <div class="why-icon" aria-hidden="true">${item.icon}</div>
      <h3 class="why-title">${item.title}</h3>
      <p class="why-desc">${item.desc}</p>
    </div>
  `).join('');
}

/* ============================================================
   PROCESS
   ============================================================ */
function renderProcessSteps() {
  const wrap = document.getElementById('process-steps');
  if (!wrap) return;
  const steps = [
    { num: '01', icon: '💬', title: 'Initial Consultation', desc: 'We assess your needs, goals, and target markets in a discovery session.' },
    { num: '02', icon: '🔍', title: 'Market Analysis',      desc: 'Deep-dive research into regulatory landscape, competition, and opportunity.' },
    { num: '03', icon: '📋', title: 'Strategy Design',      desc: 'Custom go-to-market plan with timelines, milestones, and KPIs.' },
    { num: '04', icon: '🚀', title: 'Execution',            desc: 'Full deployment of distribution, licensing, and partner onboarding.' },
    { num: '05', icon: '📈', title: 'Growth & Reporting',   desc: 'Ongoing performance monitoring, optimization, and expansion planning.' }
  ];
  wrap.innerHTML = steps.map(s => `
    <div class="step-card reveal">
      <div class="step-num">${s.num}</div>
      <div class="step-icon" aria-hidden="true">${s.icon}</div>
      <h3 class="step-title">${s.title}</h3>
      <p class="step-desc">${s.desc}</p>
    </div>
  `).join('');
}

/* ============================================================
   TEAM
   ============================================================ */
function renderTeam() {
  const grid = document.getElementById('team-grid');
  if (!grid) return;
  const members = [
    { initials: 'AN', name: 'Dr. Ann Nguyen',        role: 'CEO, Co-Founder',            color: '#0a3d8f', image: 'a1.png' },
    { initials: 'SN', name: 'Shane Nguyen',          role: 'COO, Co-Founder',            color: '#1a5cbf', image: 'a2.png' },
    { initials: 'HN', name: 'Dr. Hung Nguyen',       role: 'Clinical Advisor',           color: '#062a6e', image: 'a3.png' },
    { initials: 'CC', name: 'Charles R. Clotfelter', role: 'Independent Consultant',     color: '#e02020', image: 'a4.png' },
   
  ];
  grid.innerHTML = members.map(m => `
    <div class="team-card reveal">
      <div class="team-avatar" style="background:linear-gradient(135deg,${m.color},${m.color}cc)">
        ${m.image ? `<img src="/images/${m.image}" alt="${m.name}" class="team-avatar-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />` : ''}
        <div class="team-avatar-inner" style="${m.image ? 'display:none' : 'display:flex'}">${m.initials}</div>
        <div class="team-overlay" aria-hidden="true">
          <a href="#" class="team-social" aria-label="LinkedIn">in</a>
          <a href="#" class="team-social" aria-label="Twitter">𝕏</a>
          <a href="#" class="team-social" aria-label="Email">✉</a>
        </div>
      </div>
      <div class="team-info">
        <div class="team-name">${m.name}</div>
        <div class="team-role">${m.role}</div>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   NEWS (imported from news.js)
   ============================================================ */

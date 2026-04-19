// About section is rendered statically in HTML.
// This module handles any dynamic behaviour for the about section.

export function initAbout() {
  // Animate the about image pattern on hover
  const imgBg = document.querySelector('.about-img-bg');
  if (imgBg) {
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

  // Read More button
  const readMoreBtn = document.getElementById('about-read-more');
  if (readMoreBtn) {
    readMoreBtn.addEventListener('click', openAboutModal);
  }
}

export function openAboutModal() {
  // Create modal if doesn't exist
  let modal = document.getElementById('about-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'about-modal';
    modal.className = 'about-modal';
    modal.innerHTML = `
      <div class="about-modal-content">
        <button class="about-modal-close" aria-label="Close">&times;</button>
        <div class="about-modal-header">
          <div class="about-modal-logo">
            <div class="logo-arxa">
              <span class="logo-ar">AR</span>
              <span class="logo-x">
                <span class="logo-x-left"></span>
                <span class="logo-x-right"></span>
              </span>
              <span class="logo-a">A</span>
            </div>
          </div>
          <h2 class="about-modal-title">About ARXA Global</h2>
        </div>
        <div class="about-modal-body">
          <p><strong>Hi,</strong></p>
          <p>AMERI-RX ALLIANCE is the brainchild of founders with over a decade of experience in U.S. healthcare and pharmaceutical management. Trained in leading healthcare technology and sciences, our team merges American expertise with Vietnamese roots. We are committed to:</p>
          <ul>
            <li>Elevating foreign suppliers to meet FDA standards for global market penetration.</li>
            <li>Serving as a conduit between investors, manufacturers, and consumers in healthcare and medical sectors.</li>
          </ul>
          <p>As a consultancy firm versed in healthcare, finance, technology, and investment, we offer a unique perspective on both American and Asian markets, leveraging our cultural insights for client success.</p>
          
          <h3>Our Commitment</h3>
          <p>We are dedicated to bridging the gap between innovative healthcare solutions and the patients who need them most. Through strategic partnerships, regulatory expertise, and a deep understanding of global markets, ARXA Global continues to expand access to quality pharmaceutical products worldwide.</p>
          
          <h3>Why Choose ARXA Global?</h3>
          <ul>
            <li><strong>Proven Track Record:</strong> Over 15 years of successful market entries and partnerships</li>
            <li><strong>Regulatory Excellence:</strong> Full compliance with FDA, EMA, and international standards</li>
            <li><strong>Global Network:</strong> Established presence in 40+ countries across multiple continents</li>
            <li><strong>Cultural Intelligence:</strong> Unique blend of American and Asian market expertise</li>
          </ul>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    // Close handlers
    modal.querySelector('.about-modal-close').addEventListener('click', closeAboutModal);
    
    // ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeAboutModal();
    });

    // Drag to scroll functionality
    let isDown = false;
    let startY;
    let scrollTop;

    modal.addEventListener('mousedown', (e) => {
      if (e.target.closest('.about-modal-close') || 
          e.target.tagName === 'A' || 
          e.target.tagName === 'BUTTON') {
        return;
      }
      
      isDown = true;
      modal.classList.add('grabbing');
      startY = e.pageY;
      scrollTop = modal.scrollTop;
    });

    document.addEventListener('mouseleave', () => {
      isDown = false;
      modal.classList.remove('grabbing');
    });

    document.addEventListener('mouseup', () => {
      isDown = false;
      modal.classList.remove('grabbing');
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const y = e.pageY;
      const walk = (y - startY) * 1.5;
      modal.scrollTop = scrollTop - walk;
    });
  }

  // Open modal and scroll to top
  modal.classList.add('open');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

export function closeAboutModal() {
  const modal = document.getElementById('about-modal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// News section with modal functionality

export const newsArticles = [
  {
    id: 1,
    tag: 'Partnership',
    date: '1/14/23',
    author: 'Ann Truong-Nguyen',
    title: 'The signing ceremony of exclusive distribution agreement in the US market.',
    excerpt: 'We are thrilled to announce the signing of an exclusive pharmaceutical distribution agreement between LiveSpo Pharma LTD and Ameri-Rx Alliance LLC in the United States market.',
    image: 'a5.png',
    color: '#0a3d8f',
    fullContent: `
      <p><strong>Dear valued partners,</strong></p>
      
      <p>We are thrilled to announce the signing of an exclusive pharmaceutical distribution agreement between LiveSpo Pharma LTD and Ameri-Rx Alliance LLC in the United States market. The contract was signed on January 12th, 2023 in Hanoi, Vietnam and will take effect immediately. This strategic alliance will allow us to bring a wider range of high-quality pharmaceutical products to healthcare providers and patients across the country.</p>
      
      <div class="news-images">
        <img src="/images/a5.png" alt="LiveSpo signing ceremony" />
        <img src="/images/a6.png" alt="LiveSpo team photo" />
      </div>
      
      <h3>About LiveSpo Products</h3>
      <p>The LiveSpo probiotic products use the "LIQUID - MULTI-STRAIN - HIGH CONCENTRATION" technology to have a fast and clear effect, and have been scientifically and clinically proven and tested to international standards. LiveSpo products have been sold in over 20 countries worldwide.</p>
      
      <h3>Partnership Benefits</h3>
      <p>Both companies are dedicated to improving public health and providing access to the latest medical advancements. Our partnership will bring together the strengths of two leading organizations to better serve the needs of healthcare professionals and their patients.</p>
      
      <p>We look forward to a successful and productive partnership and are confident that this collaboration will lead to even greater success for both companies in the years to come.</p>
      
      <p><strong>Thank you for your continued support and partnership.</strong></p>
      
      <p>Sincerely,<br>Your ARxA Team.</p>
      
      <p style="color: #8e24aa; font-style: italic;">#livespoxamerirxalliancellc #amerirxalliance</p>
      <p style="font-style: italic; color: #666;">Photo credit: LiveSpo Pharma LTD</p>
    `
  },
  {
    id: 2,
    tag: 'Regulatory',
    date: 'March 22, 2025',
    author: 'Laura Petrov',
    title: 'Navigating EU Pharmaceutical Regulations in 2025',
    excerpt: 'Our regulatory team breaks down the latest EMA guidelines and what they mean for market entry strategies.',
    image: null,
    color: '#1a5cbf',
    fullContent: `
      <p>The European Medicines Agency (EMA) has introduced significant regulatory updates in 2025 that will impact pharmaceutical companies seeking market entry across EU member states. ARXA Global's regulatory affairs team provides comprehensive insights into these changes.</p>
      
      <h3>Key Regulatory Changes</h3>
      <p>The 2025 EMA guidelines introduce several important updates:</p>
      <ul>
        <li>Enhanced pharmacovigilance requirements for post-market surveillance</li>
        <li>Streamlined approval processes for biosimilars and generic medicines</li>
        <li>New digital health technology assessment frameworks</li>
        <li>Strengthened supply chain transparency requirements</li>
      </ul>
      
      <h3>Impact on Market Entry</h3>
      <p>These regulatory changes create both opportunities and challenges for pharmaceutical companies entering the EU market. The streamlined approval processes can reduce time-to-market by up to 30%, while enhanced compliance requirements demand more robust quality management systems.</p>
      
      <h3>ARXA Global's Regulatory Support</h3>
      <p>Our regulatory affairs team offers comprehensive support for navigating these complex requirements:</p>
      <ul>
        <li>Pre-submission regulatory strategy consultation</li>
        <li>Dossier preparation and submission management</li>
        <li>Ongoing compliance monitoring and reporting</li>
        <li>Post-approval variation management</li>
      </ul>
      
      <blockquote>"Understanding and adapting to evolving regulatory landscapes is crucial for successful market entry. Our team's expertise ensures our partners remain compliant while optimizing their market access strategies." - Laura Petrov, Head of Regulatory Affairs</blockquote>
    `
  },
  {
    id: 3,
    tag: 'Investment',
    date: 'February 14, 2025',
    author: 'Sarah Reynolds',
    title: 'ARXA Global Closes Strategic Investment Round for Biotech Expansion',
    excerpt: 'The funding will accelerate our biotech portfolio and support emerging market healthcare infrastructure.',
    image: null,
    color: '#062a6e',
    fullContent: `
      <p>ARXA Global has successfully closed a strategic investment round totaling $150 million, marking a significant milestone in our expansion into biotechnology and emerging market healthcare infrastructure.</p>
      
      <h3>Investment Overview</h3>
      <p>The funding round was led by Global Healthcare Ventures and included participation from several prominent institutional investors focused on healthcare innovation and emerging markets development.</p>
      
      <h3>Strategic Allocation</h3>
      <p>The investment will be strategically allocated across three key areas:</p>
      <ul>
        <li><strong>Biotech Portfolio Expansion (40%):</strong> Investment in promising biotech companies developing innovative therapies</li>
        <li><strong>Infrastructure Development (35%):</strong> Building cold-chain logistics in emerging markets</li>
        <li><strong>Digital Health Platforms (25%):</strong> Development of supply chain management platforms</li>
      </ul>
      
      <blockquote>"This investment enables us to accelerate our mission of connecting innovative therapies with patients worldwide." - Sarah Reynolds, COO</blockquote>
    `
  }
];

export function renderNews() {
  const grid = document.getElementById('news-grid');
  if (!grid) return;

  grid.innerHTML = newsArticles.map(a => `
    <article class="news-card reveal" data-news-id="${a.id}">
      <div class="news-img" style="background:linear-gradient(135deg,${a.color},${a.color}99)">
        ${a.image ? `<img src="/images/${a.image}" alt="${a.title}" class="news-img-thumb" />` : '<div class="news-img-inner" aria-hidden="true">💊</div>'}
        <div class="news-img-overlay" aria-hidden="true"></div>
        <span class="news-tag">${a.tag}</span>
      </div>
      <div class="news-body">
        <div class="news-date">📅 ${a.date}</div>
        ${a.author ? `<div class="news-author">By ${a.author}</div>` : ''}
        <h3 class="news-title">${a.title}</h3>
        <p class="news-excerpt">${a.excerpt}</p>
        <button class="news-read" data-news-id="${a.id}">Read Article <span aria-hidden="true">→</span></button>
      </div>
    </article>
  `).join('');

  // Add click handlers
  grid.querySelectorAll('.news-read').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.newsId);
      openNewsModal(id);
    });
  });
}

export function openNewsModal(id) {
  const article = newsArticles.find(a => a.id === id);
  if (!article) return;

  // Create modal if doesn't exist
  let modal = document.getElementById('news-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'news-modal';
    modal.className = 'news-modal';
    modal.innerHTML = `
      <div class="news-modal-content">
        <button class="news-modal-close" aria-label="Close">&times;</button>
        <div class="news-modal-header">
          <span class="news-modal-tag"></span>
          <div class="news-modal-date"></div>
        </div>
        <h2 class="news-modal-title"></h2>
        <div class="news-modal-body"></div>
      </div>
    `;
    document.body.appendChild(modal);

    // Close handlers
    modal.querySelector('.news-modal-close').addEventListener('click', closeNewsModal);
    
    // ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeNewsModal();
    });

    // Drag to scroll functionality
    let isDown = false;
    let startY;
    let scrollTop;

    modal.addEventListener('mousedown', (e) => {
      // Don't drag if clicking on close button, links, buttons, or selecting text
      if (e.target.closest('.news-modal-close') || 
          e.target.tagName === 'A' || 
          e.target.tagName === 'BUTTON' ||
          e.target.tagName === 'IMG') {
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
      const walk = (y - startY) * 1.5; // Scroll speed
      modal.scrollTop = scrollTop - walk;
    });
  }

  // Populate content
  modal.querySelector('.news-modal-tag').textContent = article.tag;
  modal.querySelector('.news-modal-tag').style.background = article.color;
  
  const dateEl = modal.querySelector('.news-modal-date');
  dateEl.textContent = article.date;
  
  // Remove old author if exists
  const oldAuthor = modal.querySelector('.news-modal-author');
  if (oldAuthor) oldAuthor.remove();
  
  // Add author if exists
  if (article.author) {
    const authorEl = document.createElement('div');
    authorEl.className = 'news-modal-author';
    authorEl.textContent = article.author;
    dateEl.insertAdjacentElement('afterend', authorEl);
  }
  
  modal.querySelector('.news-modal-title').textContent = article.title;
  modal.querySelector('.news-modal-body').innerHTML = article.fullContent;

  // Open modal and scroll to top
  modal.classList.add('open');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

export function closeNewsModal() {
  const modal = document.getElementById('news-modal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

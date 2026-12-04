document.addEventListener('DOMContentLoaded', () => {
  // 1. Tab Switcher for Mindmap Previews
  const tabBtns = document.querySelectorAll('.tab-btn');
  const previewCards = document.querySelectorAll('.mindmap-preview-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      previewCards.forEach(card => card.classList.remove('active'));

      btn.classList.add('active');
      const activeCard = document.getElementById(`preview-${targetTab}`);
      if (activeCard) {
        activeCard.classList.add('active');
      }
    });
  });

  // 2. Image Lightbox Zoom Modal
  const modalOverlay = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const modalClose = document.getElementById('modalClose');
  const zoomTriggers = document.querySelectorAll('.preview-image-box');

  zoomTriggers.forEach(box => {
    box.addEventListener('click', () => {
      const img = box.querySelector('img');
      if (img && modalOverlay && modalImg) {
        modalImg.src = img.src;
        modalOverlay.classList.add('active');
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  // 3. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other active items
      faqItems.forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 4. Dynamic Countdown Timer (Moved to top script in index.html for unified synchronization)


  // 5. Scroll Reveal Effect
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section-title, .dor-card, .step-card, .disciplina-card, .bonus-card, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });

  // 6. Reusable BonusCard Component & Interaction logic
  const bonusesData = [
    {
      badge: '🔥 INDISPENSABLE',
      imagem: './assets/meteo.webp',
      titulo: 'Bonus 01 : Module METAR & TAF',
      descricao: 'Décodez les bulletins météo et les prévisions aéronautiques directement dans l\'application.',
      precoAntigo: 'Valeur 8,00 €',
      destaque: true
    },
    {
      badge: '🔥 INDISPENSABLE',
      imagem: './assets/navigation.webp',
      titulo: 'Bonus 02 : Module Calculateur de vol E6B',
      descricao: 'Résolvez les calculs de vol essentiels avec un module visuel, simple et pratique.',
      precoAntigo: 'Valeur 7,00 €',
      destaque: false
    },
    {
      badge: '🔥 INDISPENSABLE',
      imagem: './assets/questions.webp',
      titulo: 'Bonus 03 : Module Questions clés du PPL(A)',
      descricao: 'Les points essentiels pour réussir votre PPL(A), en leçons courtes dans l\'application.',
      precoAntigo: 'Valeur 5,00 €',
      destaque: false
    },
    {
      badge: '🔥 INDISPENSABLE',
      imagem: './assets/instruments.webp',
      titulo: 'Bonus 04 : Module Instruments de vol',
      descricao: 'Reconnaissez les instruments de vol avec des leçons visuelles, claires et illustrées.',
      precoAntigo: 'Valeur 5,00 €',
      destaque: false
    }
  ];

  const bonusGrid = document.getElementById('bonusGrid');

  function BonusCard({ badge, imagem, titulo, descricao, precoAntigo, destaque }) {
    const card = document.createElement('div');
    card.className = `bonus-card ${destaque ? 'bonus-card-highlight' : ''}`;
    
    card.innerHTML = `
      ${badge ? `<div class="bonus-badge-top"><span>${badge}</span></div>` : ''}
      <div class="bonus-card-img-container">
        <img src="${imagem}" alt="${titulo}" class="bonus-card-img" loading="lazy" decoding="async" />
      </div>
      <div class="bonus-card-info">
        <h3 class="bonus-card-title">${titulo}</h3>
        <p class="bonus-card-desc">${descricao}</p>
        <div class="bonus-card-divider"></div>
        <div class="bonus-card-price-row">
          <span class="bonus-price-old">${precoAntigo}</span>
          <span class="bonus-price-free">INCLUS GRATUITEMENT</span>
        </div>
      </div>
    `;
    
    return card;
  }

  // Render cards
  if (bonusGrid) {
    bonusesData.forEach(data => {
      const cardElement = BonusCard(data);
      bonusGrid.appendChild(cardElement);
    });
  }
});

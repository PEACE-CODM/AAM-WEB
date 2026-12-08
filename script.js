(function () {
  'use strict';

  window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('is-loaded');
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.value = today;
      dateInput.min = today;
    }
  });

  const header = document.getElementById('siteHeader');
  const heroImg = document.getElementById('heroParallaxImg');

  function handleScrollHeaderAndHero() {
    const scrollY = window.scrollY;
    if (header) {
      if (scrollY > 56) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    if (heroImg && scrollY < window.innerHeight * 1.2) {
      const scale = 1.05 + scrollY * 0.00012;
      const translateY = scrollY * 0.08;
      heroImg.style.transform = `scale(${scale.toFixed(4)}) translateY(${translateY.toFixed(1)}px)`;
    }
  }

  const scrubHeadline = document.getElementById('scrubHeadline');
  let scrubWords = [];
  if (scrubHeadline) {
    const rawText = scrubHeadline.textContent.trim();
    scrubHeadline.innerHTML = rawText
      .split(/\s+/)
      .map((word) => `<span class="scrub-word">${word}</span>`)
      .join(' ');
    scrubWords = Array.from(scrubHeadline.querySelectorAll('.scrub-word'));
  }

  function updateScrubHeadline() {
    if (!scrubHeadline || scrubWords.length === 0) return;
    const rect = scrubHeadline.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.86;
    const end = vh * 0.28;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
    const litCount = Math.floor(progress * scrubWords.length);

    scrubWords.forEach((wordEl, idx) => {
      if (idx <= litCount) {
        wordEl.classList.add('lit');
      } else {
        wordEl.classList.remove('lit');
      }
    });
  }

  const tunnelContainer = document.getElementById('tunnelContainer');
  const tunnelFrame = document.getElementById('tunnelFrame');

  function updateTunnelParallax() {
    if (!tunnelContainer || !tunnelFrame) return;
    const rect = tunnelContainer.getBoundingClientRect();
    const scrollable = tunnelContainer.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const scrolled = -rect.top;
    const progress = Math.min(1, Math.max(0, scrolled / scrollable));

    const isMobile = window.innerWidth < 768;
    const startW = isMobile ? 86 : 62;
    const startH = isMobile ? 48 : 54;

    const currentW = startW + (100 - startW) * progress;
    const currentH = startH + (100 - startH) * progress;
    const currentRadius = Math.max(0, 24 * (1 - progress * 1.25));

    tunnelFrame.style.width = `${currentW.toFixed(2)}%`;
    tunnelFrame.style.height = `${currentH.toFixed(2)}%`;
    tunnelFrame.style.borderRadius = `${currentRadius.toFixed(1)}px`;
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScrollHeaderAndHero();
          updateScrubHeadline();
          updateTunnelParallax();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', updateTunnelParallax, { passive: true });
  handleScrollHeaderAndHero();
  updateScrubHeadline();
  updateTunnelParallax();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('.reveal-up').forEach((el) => revealObserver.observe(el));

  const menuItems = [
    {
      title: 'Signature Dal Makhani & Garlic Naan',
      category: 'north-indian',
      categoryLabel: 'North Indian',
      jain: true,
      tag: 'House Classic',
      description: '24-hour slow-simmered black lentils finished with white butter, paired with crisp tandoori breads. Jain preparation available.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Smoked Paneer Tikka Platter',
      category: 'starters',
      categoryLabel: 'Tandoori & Starters',
      jain: true,
      tag: 'Charcoal Roasted',
      description: 'Cottage cheese cubes marinated in hung curd, Kashmiri chilli, and aromatic spices, roasted in a clay tandoor.',
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Wok-Tossed Chilli Paneer & Crispy Rolls',
      category: 'asian',
      categoryLabel: 'Chinese & Asian',
      jain: true,
      tag: 'Indo-Asian Favourite',
      description: 'Velvety cottage cheese tossed in fiery bell pepper glaze alongside golden vegetable spring rolls.',
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Soya Chaap & Tandoori Kebab Assortment',
      category: 'starters',
      categoryLabel: 'Tandoori & Starters',
      jain: false,
      tag: 'Sharing Platter',
      description: 'Malai and achari soya chaap skewered with stuffed mushrooms and mint chutney for family table sharing.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Shahi Paneer Lababdar & Pulao',
      category: 'north-indian',
      categoryLabel: 'North Indian',
      jain: true,
      tag: 'Jain Special',
      description: 'Rich tomato-cashew velvety gravy crafted without onion or garlic on request, served with saffron jeera rice.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Botanical Citrus Mocktails & Gulab Jamun',
      category: 'beverages',
      categoryLabel: 'Beverages & Desserts',
      jain: true,
      tag: 'Sweet Finale',
      description: 'Hand-shaken passionfruit coolers, thick Belgian chocolate shakes, and warm cardamom-scented gulab jamun.',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=85'
    }
  ];

  let activeCategory = 'all';
  let jainOnly = false;
  const menuGrid = document.getElementById('menuGrid');

  function renderMenu() {
    if (!menuGrid) return;
    const filtered = menuItems.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchJain = !jainOnly || item.jain;
      return matchCat && matchJain;
    });

    menuGrid.innerHTML = filtered
      .map(
        (item) => `
      <article class="group rounded-2xl bg-cream-elevated/75 border border-olive/12 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-[0_20px_50px_-15px_rgba(14,18,1,0.14)]" data-cursor="hover">
        <div>
          <div class="relative aspect-[4/3] overflow-hidden bg-olive/10">
            <img
              src="${item.image}"
              onerror="this.onerror=null;this.src='https://placehold.co/900x675/F5E4B8/0E1201?text=AAM+Signature+Dish';"
              alt="${item.title}"
              loading="lazy"
              class="w-full h-full object-cover editorial-photo"
            />
            <div class="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
              <span class="px-3 py-1 rounded-full bg-cream/92 backdrop-blur-md text-[10px] uppercase tracking-[0.14em] font-semibold text-olive">
                ${item.categoryLabel}
              </span>
              ${
                item.jain
                  ? `<span class="px-3 py-1 rounded-full bg-olive/90 text-cream text-[10px] uppercase tracking-[0.14em] font-medium">Jain Option</span>`
                  : ''
              }
            </div>
          </div>
          <div class="p-6 sm:p-7">
            <span class="text-[11px] uppercase tracking-[0.14em] text-saffron font-medium block mb-1.5">${item.tag}</span>
            <h3 class="font-serif text-2xl sm:text-[26px] font-medium leading-[1.15] text-olive mb-2.5">
              ${item.title}
            </h3>
            <p class="text-sm text-olive-charcoal leading-[1.65]">
              ${item.description}
            </p>
          </div>
        </div>
        <div class="px-6 sm:px-7 pb-6 pt-3 border-t border-olive/10 flex items-center justify-between text-xs">
          <span class="uppercase tracking-[0.12em] text-olive-charcoal font-medium">100% Pure Veg</span>
          <button type="button" onclick="openReserveModal()" class="font-semibold uppercase tracking-[0.12em] text-olive group-hover:text-saffron transition-colors">
            Order / Book →
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  document.querySelectorAll('.menu-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-category');
      document.querySelectorAll('.menu-tab').forEach((tab) => {
        tab.classList.remove('bg-olive', 'text-cream');
        tab.classList.add('bg-cream-elevated', 'text-olive-charcoal');
      });
      btn.classList.remove('bg-cream-elevated', 'text-olive-charcoal');
      btn.classList.add('bg-olive', 'text-cream');
      renderMenu();
    });
  });

  window.toggleJainFilter = function () {
    jainOnly = !jainOnly;
    const btn = document.getElementById('jainFilterBtn');
    const indicator = document.getElementById('jainIndicator');
    btn.setAttribute('aria-pressed', String(jainOnly));
    if (jainOnly) {
      btn.classList.add('bg-olive', 'text-cream', 'border-olive');
      btn.classList.remove('bg-cream-elevated', 'text-olive');
      indicator.classList.add('bg-saffron-light', 'border-cream');
    } else {
      btn.classList.remove('bg-olive', 'text-cream', 'border-olive');
      btn.classList.add('bg-cream-elevated', 'text-olive');
      indicator.classList.remove('bg-saffron-light', 'border-cream');
    }
    renderMenu();
  };

  renderMenu();

  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach((el) => el.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeMobileMenuBtn = document.getElementById('closeMobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function openMobileDrawer() {
    mobileDrawer.style.transform = 'translateY(0%)';
    mobileDrawer.classList.remove('pointer-events-none');
    document.body.style.overflow = 'hidden';
  }

  window.closeMobileDrawer = function () {
    mobileDrawer.style.transform = 'translateY(-100%)';
    mobileDrawer.classList.add('pointer-events-none');
    document.body.style.overflow = '';
  };

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileDrawer);
  if (closeMobileMenuBtn) closeMobileMenuBtn.addEventListener('click', window.closeMobileDrawer);
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', window.closeMobileDrawer);
  });

  const reserveModal = document.getElementById('reserveModal');
  const reservationForm = document.getElementById('reservationForm');

  window.openReserveModal = function () {
    reserveModal.classList.remove('hidden');
    reserveModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  window.closeReserveModal = function () {
    reserveModal.classList.add('hidden');
    reserveModal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  if (reserveModal) {
    reserveModal.addEventListener('click', (e) => {
      if (e.target === reserveModal) window.closeReserveModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeReserveModal();
      window.closeMobileDrawer();
    }
  });

  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('guestName').value.trim();
      const phone = document.getElementById('guestPhone').value.trim();
      const outlet = document.getElementById('outletSelect').value;
      const date = document.getElementById('bookingDate').value;
      const time = document.getElementById('bookingTime').value;
      const guests = document.getElementById('guestCount').value;
      const jain = document.getElementById('jainPref').checked ? 'Yes (Jain Menu Requested)' : 'Standard Pure Veg';

      const summary = `Name: ${name} | Phone: ${phone} | Outlet: AAM ${outlet} | Date: ${date} at ${time} | ${guests} | Dietary: ${jain}`;
      const feedback = document.getElementById('bookingFeedback');
      const summaryText = document.getElementById('bookingSummaryText');
      summaryText.textContent = summary;
      feedback.classList.remove('hidden');

      const waMessage = encodeURIComponent(
        `Hello AAM Restaurant, I would like to reserve a table:\n• Name: ${name}\n• Phone: ${phone}\n• Outlet: ${outlet}\n• Date & Time: ${date}, ${time}\n• Guests: ${guests}\n• Preference: ${jain}`
      );
      window.open(`https://wa.me/9185959xxxxx?text=${waMessage}`, '_blank', 'noopener,noreferrer');
    });
  }

  const cursorDot = document.getElementById('cursorDot');
  if (cursorDot && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.classList.add('active');
    });

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"]')) {
        cursorDot.classList.add('hovering');
      } else {
        cursorDot.classList.remove('hovering');
      }
    });

    function animateCursor() {
      dotX += (mouseX - dotX) * 0.2;
      dotY += (mouseY - dotY) * 0.2;
      cursorDot.style.left = `${dotX.toFixed(1)}px`;
      cursorDot.style.top = `${dotY.toFixed(1)}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }
})();

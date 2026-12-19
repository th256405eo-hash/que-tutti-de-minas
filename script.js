/* ==========================================================================
   QUE TUTTI DE MINAS — Interatividade, Horário ao Vivo, Cardápio & Sacola
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5531971612767';

  // --------------------------------------------------------------------------
  // Dados do Cardápio (8 itens artesanais com imagens de alta qualidade)
  // --------------------------------------------------------------------------
  const MENU_ITEMS = [
    {
      id: 'pao-de-queijo-canastra',
      name: 'Pão de Queijo da Canastra',
      category: 'quitandas',
      categoryLabel: 'Quitandas & Salgados',
      badge: 'Mais Pedido',
      accentBadge: true,
      price: 12.0,
      description: 'Casquinha dourada e miolo macio feito com queijo artesanal da Serra da Canastra. Porção com 3 unidades quentinhas.',
      image: 'https://images.unsplash.com/photo-1598142982901-df6cec10ae35?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'empadinha-frango-requeijao',
      name: 'Empadinha de Frango & Requeijão',
      category: 'quitandas',
      categoryLabel: 'Quitandas & Salgados',
      badge: 'Massa Podre',
      accentBadge: false,
      price: 14.5,
      description: 'Massa amanteigada que derrete na boca, recheada com frango desfiado temperado na hora e requeijão cremoso de raspa.',
      image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'broa-fuba-cremosa',
      name: 'Broa de Fubá com Erva-Doce',
      category: 'quitandas',
      categoryLabel: 'Quitandas & Salgados',
      badge: 'Receita de Vó',
      accentBadge: false,
      price: 11.0,
      description: 'Clássica quitanda mineira de fubá mimoso com toque suave de erva-doce e queijo curado. Perfeita com café coado.',
      image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'bolo-cenoura-chocolate',
      name: 'Bolo de Cenoura com Calda',
      category: 'bolos',
      categoryLabel: 'Bolos & Doces',
      badge: 'Fatia Generosa',
      accentBadge: true,
      price: 16.0,
      description: 'Massa fofinha de cenoura fresca coberta com calda cremosa de chocolate meio amargo servida levemente morna.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'torta-doce-de-leite',
      name: 'Torta de Doce de Leite Mineiro',
      category: 'bolos',
      categoryLabel: 'Bolos & Doces',
      badge: 'Especial da Casa',
      accentBadge: true,
      price: 18.5,
      description: 'Base crocante de biscoito artesanal com recheio aveludado de doce de leite de tacho e praliné de nozes.',
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'bolo-fuba-goiabada',
      name: 'Bolo de Fubá com Goiabada',
      category: 'bolos',
      categoryLabel: 'Bolos & Doces',
      badge: 'Clássico Mineiro',
      accentBadge: false,
      price: 15.0,
      description: 'Bolo caseiro macio com pedaços derretidos de goiabada cascão artesanal no meio da massa.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'cafe-coado-sul-de-minas',
      name: 'Café Coado do Sul de Minas',
      category: 'bebidas',
      categoryLabel: 'Cafés & Chás',
      badge: 'Grão Especial',
      accentBadge: false,
      price: 10.0,
      description: 'Café 100% arábica de torra média, notas de caramelo e chocolate, passado no coador individual direto na sua mesa.',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'cha-infusao-da-praca',
      name: 'Infusão Artesanal da Praça',
      category: 'bebidas',
      categoryLabel: 'Cafés & Chás',
      badge: 'Casa de Chá',
      accentBadge: true,
      price: 14.0,
      description: 'Bule aromático com capim-cidreira fresco, maçã desidratada, canela em rama e um toque suave de mel de florada silvestre.',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80'
    }
  ];

  // Dados da Galeria para Lightbox
  const GALLERY_ITEMS = [
    {
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85',
      caption: 'Nosso Refúgio no Floresta — Luz natural e acolhimento na Praça Comendador Negrão de Lima'
    },
    {
      src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85',
      caption: 'Café Coado na Hora — Grãos selecionados do Sul de Minas'
    },
    {
      src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=85',
      caption: 'Fornadas do Dia — Quitandas e folhados artesanais sempre fresquinhos'
    },
    {
      src: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1400&q=85',
      caption: 'Casa de Chá — Infusões aromáticas para desacelerar a tarde'
    },
    {
      src: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1400&q=85',
      caption: 'Doces & Bolos Afetivos — Receitas de família feitas com carinho'
    },
    {
      src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=85',
      caption: 'Clima de Interior em BH — Boa prosa e tranquilidade no coração do Floresta'
    }
  ];

  // Estado da Sacola
  const bag = new Map();
  let activeFilter = 'todos';

  // Utilitário de moeda BRL
  const formatBRL = (value) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // --------------------------------------------------------------------------
  // 1. Preloader Suave
  // --------------------------------------------------------------------------
  const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    const hide = () => preloader.classList.add('hidden');
    window.addEventListener('load', () => setTimeout(hide, 450));
    setTimeout(hide, 2200);
  };

  // --------------------------------------------------------------------------
  // 2. Navbar Inteligente + Menu Mobile + Voltar ao Topo
  // --------------------------------------------------------------------------
  const initNavigation = () => {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const backToTop = document.getElementById('backToTop');

    const handleScroll = () => {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', y > 50);
      if (backToTop) backToTop.classList.toggle('visible', y > 480);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (menuToggle && mobileMenu) {
      const toggleMenu = (forceClose = false) => {
        const isOpen = forceClose ? false : !mobileMenu.classList.contains('open');
        mobileMenu.classList.toggle('open', isOpen);
        menuToggle.classList.toggle('active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      };

      menuToggle.addEventListener('click', () => toggleMenu());
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => toggleMenu(true));
      });
    }

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  };

  // --------------------------------------------------------------------------
  // 3. Indicador Dinâmico "Aberto / Fechado Agora" (America/Sao_Paulo)
  // --------------------------------------------------------------------------
  const getBrasiliaTime = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });

    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const day = weekdayMap[map.weekday];
    const hour = parseInt(map.hour, 10) % 24;
    const minute = parseInt(map.minute, 10);
    return { day, hour, minute, totalMinutes: hour * 60 + minute };
  };

  const evaluateOpeningStatus = () => {
    // Horários:
    // Seg (1) e Ter (2): Fechado
    // Qua (3), Qui (4), Sex (5): 09:00 às 18:30
    // Sáb (6): 09:00 às 17:00
    // Dom (0): 09:00 às 12:30
    const schedule = {
      0: { open: 9 * 60, close: 12 * 60 + 30, label: '12h30' },
      1: null,
      2: null,
      3: { open: 9 * 60, close: 18 * 60 + 30, label: '18h30' },
      4: { open: 9 * 60, close: 18 * 60 + 30, label: '18h30' },
      5: { open: 9 * 60, close: 18 * 60 + 30, label: '18h30' },
      6: { open: 9 * 60, close: 17 * 60, label: '17h00' }
    };

    const dayNames = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
    const { day, totalMinutes } = getBrasiliaTime();
    const todayRule = schedule[day];

    if (todayRule && totalMinutes >= todayRule.open && totalMinutes < todayRule.close) {
      return {
        isOpen: true,
        text: `Aberto agora • Até ${todayRule.label}`,
        day
      };
    }

    // Se ainda vai abrir hoje
    if (todayRule && totalMinutes < todayRule.open) {
      return {
        isOpen: false,
        text: 'Fechado agora • Abre hoje às 09h00',
        day
      };
    }

    // Encontrar próximo dia aberto
    for (let offset = 1; offset <= 7; offset++) {
      const nextDay = (day + offset) % 7;
      if (schedule[nextDay]) {
        const when = offset === 1 ? 'amanhã' : dayNames[nextDay];
        return {
          isOpen: false,
          text: `Fechado agora • Abre ${when} às 09h00`,
          day
        };
      }
    }

    return { isOpen: false, text: 'Consulte nossos horários', day };
  };

  const updateLiveStatus = () => {
    const status = evaluateOpeningStatus();
    document.querySelectorAll('[data-live-status]').forEach((pill) => {
      pill.classList.toggle('is-open', status.isOpen);
      pill.classList.toggle('is-closed', !status.isOpen);
      const textEl = pill.querySelector('.status-text');
      if (textEl) textEl.textContent = status.text;
    });

    // Destaca o dia atual na tabela de horários
    const hoursList = document.getElementById('hoursList');
    if (hoursList) {
      hoursList.querySelectorAll('li').forEach((li) => {
        const days = (li.dataset.days || '').split(',').map(Number);
        li.classList.toggle('today', days.includes(status.day));
      });
    }
  };

  // --------------------------------------------------------------------------
  // 4. Scroll Reveal (Intersection Observer API)
  // --------------------------------------------------------------------------
  const initScrollReveal = () => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  };

  // --------------------------------------------------------------------------
  // 5. Cardápio Interativo & Sacola de Encomenda (WhatsApp)
  // --------------------------------------------------------------------------
  const showToast = (message) => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  const renderMenu = (filter = 'todos') => {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;

    const filtered =
      filter === 'todos'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === filter);

    grid.innerHTML = filtered
      .map(
        (item, idx) => `
      <article class="menu-card" style="animation-delay: ${idx * 60}ms">
        <div class="menu-card-media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="menu-tag ${item.accentBadge ? 'accent' : ''}">${item.badge}</span>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h3 class="menu-card-title">${item.name}</h3>
            <span class="menu-card-price">${formatBRL(item.price)}</span>
          </div>
          <p class="menu-card-desc">${item.description}</p>
          <button type="button" class="btn-add-bag" data-add-id="${item.id}">
            <i data-lucide="plus"></i>
            <span>Adicionar à lista</span>
          </button>
        </div>
      </article>
    `
      )
      .join('');

    if (window.lucide) window.lucide.createIcons();

    grid.querySelectorAll('[data-add-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToBag(btn.dataset.addId);
      });
    });
  };

  const addToBag = (id) => {
    const item = MENU_ITEMS.find((i) => i.id === id);
    if (!item) return;
    const current = bag.get(id);
    if (current) {
      current.qty += 1;
    } else {
      bag.set(id, { ...item, qty: 1 });
    }
    updateBagUI();
    showToast(`"${item.name}" adicionado à sua lista!`);
  };

  const updateBagQty = (id, delta) => {
    const entry = bag.get(id);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      bag.delete(id);
    }
    updateBagUI();
  };

  const updateBagUI = () => {
    const bagItemsEl = document.getElementById('bagItems');
    const bagTotalEl = document.getElementById('bagTotal');
    const navBagCount = document.getElementById('navBagCount');
    const floatingBagBtn = document.getElementById('floatingBagBtn');
    const floatingBagCount = document.getElementById('floatingBagCount');
    const sendBtn = document.getElementById('sendWhatsappBtn');

    let totalQty = 0;
    let totalPrice = 0;

    bag.forEach((entry) => {
      totalQty += entry.qty;
      totalPrice += entry.price * entry.qty;
    });

    if (navBagCount) {
      navBagCount.textContent = String(totalQty);
      navBagCount.hidden = totalQty === 0;
    }
    if (floatingBagBtn && floatingBagCount) {
      floatingBagCount.textContent = String(totalQty);
      floatingBagBtn.hidden = totalQty === 0;
    }
    if (bagTotalEl) bagTotalEl.textContent = formatBRL(totalPrice);
    if (sendBtn) sendBtn.disabled = totalQty === 0;

    if (!bagItemsEl) return;

    if (bag.size === 0) {
      bagItemsEl.innerHTML = `
        <div class="bag-empty">
          <i data-lucide="shopping-bag"></i>
          <p>Sua sacola está vazia.<br/>Escolha suas quitandas, bolos ou cafés no cardápio!</p>
        </div>
      `;
    } else {
      bagItemsEl.innerHTML = Array.from(bag.values())
        .map(
          (entry) => `
        <div class="bag-item">
          <img src="${entry.image}" alt="${entry.name}" />
          <div class="bag-item-info">
            <h4>${entry.name}</h4>
            <span>${formatBRL(entry.price * entry.qty)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-id="${entry.id}" data-delta="-1" aria-label="Diminuir quantidade">−</button>
            <span>${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${entry.id}" data-delta="1" aria-label="Aumentar quantidade">+</button>
          </div>
        </div>
      `
        )
        .join('');

      bagItemsEl.querySelectorAll('.qty-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          updateBagQty(btn.dataset.qtyId, Number(btn.dataset.delta));
        });
      });
    }

    if (window.lucide) window.lucide.createIcons();
  };

  const initMenuAndBag = () => {
    renderMenu(activeFilter);
    updateBagUI();

    // Filtros
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle('active', isCurrent);
          b.setAttribute('aria-selected', String(isCurrent));
        });
        renderMenu(activeFilter);
      });
    });

    // Drawer da Sacola
    const drawer = document.getElementById('bagDrawer');
    const backdrop = document.getElementById('bagBackdrop');
    const openBtns = [
      document.getElementById('navBagBtn'),
      document.getElementById('floatingBagBtn')
    ];
    const closeBtn = document.getElementById('closeBagBtn');
    const sendBtn = document.getElementById('sendWhatsappBtn');
    const orderNote = document.getElementById('orderNote');

    const setBagOpen = (open) => {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      backdrop.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('no-scroll', open);
    };

    openBtns.forEach((btn) => btn && btn.addEventListener('click', () => setBagOpen(true)));
    if (closeBtn) closeBtn.addEventListener('click', () => setBagOpen(false));
    if (backdrop) backdrop.addEventListener('click', () => setBagOpen(false));

    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        if (bag.size === 0) return;
        let total = 0;
        const lines = ['Olá, *Que Tutti de Minas*! Gostaria de fazer o seguinte pedido:', ''];
        bag.forEach((entry) => {
          const sub = entry.price * entry.qty;
          total += sub;
          lines.push(`• ${entry.qty}x ${entry.name} — ${formatBRL(sub)}`);
        });
        lines.push('', `*Total estimado:* ${formatBRL(total)}`);
        const note = orderNote ? orderNote.value.trim() : '';
        if (note) {
          lines.push(`*Observações:* ${note}`);
        }
        lines.push('', 'Aguardo a confirmação. Obrigado(a)!');

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }
  };

  // --------------------------------------------------------------------------
  // 6. Lightbox da Galeria
  // --------------------------------------------------------------------------
  const initLightbox = () => {
    const modal = document.getElementById('lightboxModal');
    const imgEl = document.getElementById('lightboxImg');
    const captionEl = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const triggers = document.querySelectorAll('[data-lightbox-index]');

    if (!modal || !imgEl || !captionEl) return;

    let currentIndex = 0;

    const showSlide = (idx) => {
      currentIndex = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      const item = GALLERY_ITEMS[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.caption;
      captionEl.textContent = item.caption;
    };

    const openLightbox = (idx) => {
      showSlide(idx);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    };

    const closeLightbox = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    };

    triggers.forEach((el) => {
      const idx = Number(el.dataset.lightboxIndex);
      el.addEventListener('click', () => openLightbox(idx));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
    });
  };

  // --------------------------------------------------------------------------
  // 7. Carrossel Interativo de Depoimentos
  // --------------------------------------------------------------------------
  const initTestimonialCarousel = () => {
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const wrapper = document.getElementById('testimonialCarousel');

    if (!track || !dotsContainer) return;

    const slides = track.querySelectorAll('.testimonial-card');
    const total = slides.length;
    let index = 0;
    let timer = null;

    // Cria dots
    dotsContainer.innerHTML = Array.from({ length: total })
      .map(
        (_, i) =>
          `<button type="button" class="carousel-dot ${i === 0 ? 'active' : ''}" aria-label="Ir para depoimento ${i + 1}"></button>`
      )
      .join('');

    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    const goTo = (nextIdx) => {
      index = (nextIdx + total) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    };

    const startAuto = () => {
      stopAuto();
      timer = setInterval(() => goTo(index + 1), 6000);
    };

    const stopAuto = () => {
      if (timer) clearInterval(timer);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(index - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(index + 1); startAuto(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goTo(i);
        startAuto();
      });
    });

    if (wrapper) {
      wrapper.addEventListener('mouseenter', stopAuto);
      wrapper.addEventListener('mouseleave', startAuto);

      // Suporte a swipe em telas touch
      let startX = 0;
      wrapper.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
      }, { passive: true });
      wrapper.addEventListener('touchend', (e) => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) {
          goTo(diff > 0 ? index + 1 : index - 1);
          startAuto();
        }
      }, { passive: true });
    }

    startAuto();
  };

  // --------------------------------------------------------------------------
  // Inicialização Geral
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    if (window.lucide) window.lucide.createIcons();

    initPreloader();
    initNavigation();
    updateLiveStatus();
    setInterval(updateLiveStatus, 60000);
    initScrollReveal();
    initMenuAndBag();
    initLightbox();
    initTestimonialCarousel();
  });
})();

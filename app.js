/* ==========================================================================
   Lava Camp — Interactive Behavior & Mercury Editorial Motion
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Adaptive Navigation Polarity (dark over charcoal, light over lavender)
     ------------------------------------------------------------------------ */
  const siteNav = document.getElementById('siteNav');
  const navBurger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const themedSections = Array.prototype.slice.call(document.querySelectorAll('[data-nav-theme]'));

  function updateNavTheme() {
    if (!siteNav || themedSections.length === 0) return;
    const probeY = 40;
    let theme = 'dark';
    for (let i = 0; i < themedSections.length; i++) {
      const rect = themedSections[i].getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        theme = themedSections[i].dataset.navTheme || 'dark';
        break;
      }
    }
    siteNav.classList.toggle('is-light', theme === 'light' && !siteNav.classList.contains('is-menu-open'));
  }

  window.addEventListener('scroll', updateNavTheme, { passive: true });
  window.addEventListener('resize', updateNavTheme, { passive: true });
  updateNavTheme();

  function setMobileMenu(open) {
    if (!siteNav || !navBurger || !mobileMenu) return;
    siteNav.classList.toggle('is-menu-open', open);
    mobileMenu.classList.toggle('is-open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    updateNavTheme();
  }

  if (navBurger) {
    navBurger.addEventListener('click', function () {
      setMobileMenu(!siteNav.classList.contains('is-menu-open'));
    });
  }

  document.querySelectorAll('.mobile-menu-link').forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  /* ------------------------------------------------------------------------
     2. Interactive Mercury Program Tabs (Section 2)
     ------------------------------------------------------------------------ */
  const TAB_DATA = {
    rental: {
      label: 'Прокат',
      kpis: [
        { label: 'Стоимость от', value: '1 000 ₽' },
        { label: 'Выходные (Пт–Вс)', value: '2 100 ₽' },
        { label: 'Комплектация', value: 'Всё в сборе' }
      ],
      rows: [
        { badge: '01', name: 'Комплект сноуборда (доска + ботинки)', sub: 'Будни 1 000 ₽ · выходной 1 200 ₽ · свежий скользяк', price: 'от 1 000 ₽', service: 'Прокат комплекта: сноуборд / горные лыжи', format: 'На 1 день' },
        { badge: '02', name: 'Комплект горных лыж (лыжи + ботинки)', sub: 'Топовые бренды, подгонка креплений под ваш вес', price: 'от 1 000 ₽', service: 'Прокат комплекта: сноуборд / горные лыжи', format: 'На 1 день' },
        { badge: '03', name: 'Тариф «Все выходные» (Пт–Вс)', sub: 'С вечера пятницы до вечера воскресенья', price: '2 100 ₽', service: 'Тариф «Все выходные» (Пт вечер — Вс вечер)', format: 'На выходные / поездку' },
        { badge: '04', name: 'Отдельная экипировка и позиции', sub: 'Доска, лыжи или ботинки по отдельности', price: 'от 600 ₽', service: 'Отдельные позиции снаряжения (доска / лыжи / ботинки)', format: 'На 1 день' }
      ]
    },
    service: {
      label: 'Ски-сервис',
      kpis: [
        { label: 'Мелкий ремонт от', value: '100 ₽' },
        { label: 'Полное ТО от', value: '1 000 ₽' },
        { label: 'Адрес', value: 'Николаева, 11' }
      ],
      rows: [
        { badge: '01', name: 'Комплексная подготовка к склону', sub: 'Заточка кантов, горячий парафин и проверка креплений', price: 'от 1 000 ₽', service: 'Комплексный сервис лыж / сноуборда', format: 'На 1 день' },
        { badge: '02', name: 'Нанесение парафина и заточка кантов', sub: 'Уверенное скольжение и держак на жёстком склоне', price: 'в мастерской', service: 'Нанесение парафина и заточка кантов', format: 'На 1 день' },
        { badge: '03', name: 'Ремонт царапин и расслоений', sub: 'Заливка скользяка и восстановление конструкции', price: 'от 100 ₽', service: 'Ремонт глубоких царапин и расслоений', format: 'На 1 день' },
        { badge: '04', name: 'Установка и настройка креплений', sub: 'Регулировка DIN и углов стойки с консультацией', price: 'по записи', service: 'Установка и настройка креплений', format: 'На 1 день' }
      ]
    },
    tours: {
      label: 'Туры и трансферы',
      kpis: [
        { label: 'Выезд в Силичи', value: '08:00–19:00' },
        { label: 'Транспорт', value: 'Sprinter' },
        { label: 'Маршруты', value: 'РФ и РБ' }
      ],
      rows: [
        { badge: '01', name: 'Трансфер в ГСК «Силичи» и «Логойск»', sub: 'Чёрный Mercedes-Benz Sprinter · весь день на склоне', price: 'по дате выезда', service: 'Трансфер в ГСК «Силичи» / «Логойск»', format: 'Тур / групповой выезд' },
        { badge: '02', name: 'Хибины и Териберка', sub: 'Авторские зимние выезды и северная природа', price: 'по программе', service: 'Авторский горнолыжный / активный тур', format: 'Тур / групповой выезд' },
        { badge: '03', name: 'Алтай, Байкал и Сахалин', sub: 'Продуманные маршруты в компании райдеров', price: 'по программе', service: 'Авторский горнолыжный / активный тур', format: 'Тур / групповой выезд' },
        { badge: '04', name: 'Дагестан и активные уикенды', sub: 'Горные маршруты и трансфер под ключ', price: 'по программе', service: 'Авторский горнолыжный / активный тур', format: 'Тур / групповой выезд' }
      ]
    },
    school: {
      label: 'Обучение и актив',
      kpis: [
        { label: 'Инструктор', value: '2 500 ₽/ч' },
        { label: 'Инвентарь', value: 'Включён' },
        { label: 'Сезонность', value: 'Круглый год' }
      ],
      rows: [
        { badge: '01', name: 'Индивидуальное занятие с инструктором', sub: 'Горные лыжи или сноуборд · оборудование уже включено', price: '2 500 ₽ / час', service: 'Обучение с инструктором (горные лыжи / сноуборд)', format: 'На 1 день' },
        { badge: '02', name: 'Сплит-тренировки на склоне (2 часа)', sub: 'Склон на Исаковского, Доманичи · уверенная база', price: 'по расписанию', service: 'Сплит-тренировка или групповое занятие (2 часа)', format: 'На выходные / поездку' },
        { badge: '03', name: 'Фэтбайки, SUP-борды, палатки и тир', sub: 'Всесезонный прокат, сап-туры и спортивные корпоративы', price: 'по запросу', service: 'Прокат туристического и летнего снаряжения', format: 'На выходные / поездку' },
        { badge: '04', name: 'Подарочный сертификат Lava Camp', sub: 'На прокат, занятие с инструктором или любую активность', price: 'в подарок', service: 'Подарочный сертификат Lava Camp', format: 'На 1 день' }
      ]
    }
  };

  const tabBtns = document.querySelectorAll('.mercury-tab');
  const panelTabLabel = document.getElementById('panelTabLabel');
  const panelKpi1Label = document.getElementById('panelKpi1Label');
  const panelKpi1Val = document.getElementById('panelKpi1Val');
  const panelKpi2Label = document.getElementById('panelKpi2Label');
  const panelKpi2Val = document.getElementById('panelKpi2Val');
  const panelKpi3Label = document.getElementById('panelKpi3Label');
  const panelKpi3Val = document.getElementById('panelKpi3Val');
  const panelRows = document.getElementById('panelRows');

  function renderProgramTab(key) {
    const data = TAB_DATA[key];
    if (!data || !panelRows) return;

    tabBtns.forEach(function (btn) {
      const active = btn.dataset.tab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (panelTabLabel) panelTabLabel.textContent = data.label;
    if (panelKpi1Label) panelKpi1Label.textContent = data.kpis[0].label;
    if (panelKpi1Val) panelKpi1Val.textContent = data.kpis[0].value;
    if (panelKpi2Label) panelKpi2Label.textContent = data.kpis[1].label;
    if (panelKpi2Val) panelKpi2Val.textContent = data.kpis[1].value;
    if (panelKpi3Label) panelKpi3Label.textContent = data.kpis[2].label;
    if (panelKpi3Val) panelKpi3Val.textContent = data.kpis[2].value;

    panelRows.innerHTML = '';
    data.rows.forEach(function (item) {
      const row = document.createElement('div');
      row.className = 'panel-row';
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');

      row.innerHTML =
        '<div class="panel-row-left">' +
          '<span class="panel-row-icon">' + item.badge + '</span>' +
          '<div>' +
            '<div class="panel-row-name">' + item.name + '</div>' +
            '<div class="panel-row-sub">' + item.sub + '</div>' +
          '</div>' +
        '</div>' +
        '<span class="panel-row-price">' + item.price + '</span>';

      function openRow() {
        openBookingModal({
          service: item.service,
          format: item.format || (key === 'tours' ? 'Тур / групповой выезд' : 'На 1 день')
        });
      }

      row.addEventListener('click', openRow);
      row.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openRow();
        }
      });

      panelRows.appendChild(row);
    });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderProgramTab(btn.dataset.tab);
    });
  });

  renderProgramTab('rental');

  /* ------------------------------------------------------------------------
     3. Price Catalog Filtering
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const catalogRows = document.querySelectorAll('.catalog-row');

  function applyFilter(category) {
    filterPills.forEach(function (pill) {
      const active = pill.dataset.filter === category;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    catalogRows.forEach(function (row) {
      const match = category === 'all' || row.dataset.category === category;
      row.classList.toggle('is-hidden', !match);
    });
  }

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      applyFilter(pill.dataset.filter || 'all');
    });
  });

  document.querySelectorAll('[data-jump-filter]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (link.dataset.jumpFilter) {
        applyFilter(link.dataset.jumpFilter);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Booking Modal & Hero Capsule
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('bookingModalClose');
  const serviceSelect = document.getElementById('bookingService');
  const formatPills = document.querySelectorAll('.format-pill');
  const summaryTitle = document.getElementById('summaryTitle');
  const summaryDetails = document.getElementById('summaryDetails');
  const heroQuickForm = document.getElementById('heroQuickForm');
  const heroQuickInput = document.getElementById('heroQuickInput');

  let selectedFormat = 'На 1 день';

  function updateSummary() {
    if (!serviceSelect || !summaryTitle || !summaryDetails) return;
    const opt = serviceSelect.options[serviceSelect.selectedIndex];
    const name = opt ? opt.value : 'Прокат комплекта: сноуборд / горные лыжи';
    const price = opt ? opt.dataset.price : 'от 1 000 ₽';
    summaryTitle.textContent = name;
    summaryDetails.textContent = selectedFormat + ' · ' + price + ' · Ежедневно 10:00–22:00 по записи';
  }

  function setFormat(fmt) {
    selectedFormat = fmt || 'На 1 день';
    formatPills.forEach(function (pill) {
      pill.classList.toggle('is-active', pill.dataset.formatOpt === selectedFormat);
    });
    updateSummary();
  }

  function openBookingModal(opts) {
    if (!modal) return;
    setMobileMenu(false);

    if (opts && opts.service && serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === opts.service) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    setFormat(opts && opts.format ? opts.format : 'На 1 день');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach(function (el) {
    el.addEventListener('click', function () {
      openBookingModal({
        service: el.dataset.service || null,
        format: el.dataset.format || null
      });
    });
  });

  catalogRows.forEach(function (row) {
    function openCat() {
      const cat = row.dataset.category;
      const svc = row.dataset.service || '';
      let defaultFmt = 'На 1 день';
      if (svc.indexOf('выходные') !== -1) {
        defaultFmt = 'На выходные / поездку';
      } else if (cat === 'tours' && svc.indexOf('сертификат') === -1) {
        defaultFmt = 'Тур / групповой выезд';
      }
      openBookingModal({
        service: svc || null,
        format: defaultFmt
      });
    }
    row.addEventListener('click', openCat);
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCat();
      }
    });
  });

  if (heroQuickForm) {
    heroQuickForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = heroQuickInput ? heroQuickInput.value.trim().toLowerCase() : '';
      let matchedService = null;
      let matchedFormat = 'На 1 день';

      if (val.indexOf('парафин') !== -1 || val.indexOf('кант') !== -1) {
        matchedService = 'Нанесение парафина и заточка кантов';
      } else if (val.indexOf('ремонт') !== -1 || val.indexOf('царап') !== -1) {
        matchedService = 'Ремонт глубоких царапин и расслоений';
      } else if (val.indexOf('креп') !== -1) {
        matchedService = 'Установка и настройка креплений';
      } else if (val.indexOf('сервис') !== -1 || val.indexOf('то') !== -1) {
        matchedService = 'Комплексный сервис лыж / сноуборда';
      } else if (val.indexOf('силич') !== -1 || val.indexOf('логойск') !== -1 || val.indexOf('трансфер') !== -1) {
        matchedService = 'Трансфер в ГСК «Силичи» / «Логойск»';
        matchedFormat = 'Тур / групповой выезд';
      } else if (val.indexOf('тур') !== -1 || val.indexOf('хибин') !== -1 || val.indexOf('алта') !== -1 || val.indexOf('байкал') !== -1 || val.indexOf('дагест') !== -1) {
        matchedService = 'Авторский горнолыжный / активный тур';
        matchedFormat = 'Тур / групповой выезд';
      } else if (val.indexOf('инструкт') !== -1 || val.indexOf('обуч') !== -1 || val.indexOf('тренир') !== -1) {
        matchedService = 'Обучение с инструктором (горные лыжи / сноуборд)';
      } else if (val.indexOf('выходн') !== -1) {
        matchedService = 'Тариф «Все выходные» (Пт вечер — Вс вечер)';
        matchedFormat = 'На выходные / поездку';
      } else if (val.indexOf('сертиф') !== -1 || val.indexOf('подар') !== -1) {
        matchedService = 'Подарочный сертификат Lava Camp';
      } else if (val.indexOf('сноуборд') !== -1 || val.indexOf('лыж') !== -1 || val.indexOf('доск') !== -1) {
        matchedService = 'Прокат комплекта: сноуборд / горные лыжи';
      }

      openBookingModal({
        service: matchedService,
        format: matchedFormat
      });
    });
  }

  if (serviceSelect) serviceSelect.addEventListener('change', updateSummary);
  formatPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      setFormat(pill.dataset.formatOpt);
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeBookingModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeBookingModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeBookingModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     6. Luxury Editorial Typography & Scroll Motion
     ------------------------------------------------------------------------ */
  function splitWords(el, baseDelay, step) {
    if (!el || el.dataset.splitDone === 'true') return;
    const text = (el.textContent || '').trim();
    if (!text) return;
    el.setAttribute('aria-label', text);

    const words = text.split(/\s+/);
    const frag = document.createDocumentFragment();
    words.forEach(function (word, idx) {
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.textContent = word;
      inner.style.setProperty('--word-delay', baseDelay + idx * step + 'ms');

      mask.appendChild(inner);
      frag.appendChild(mask);
      if (idx < words.length - 1) frag.appendChild(document.createTextNode(' '));
    });

    el.textContent = '';
    el.appendChild(frag);
    el.dataset.splitDone = 'true';
  }

  document.querySelectorAll('.split-heading').forEach(function (heading) {
    const isHero = !!heading.closest('.hero');
    splitWords(heading, isHero ? 80 : 60, isHero ? 55 : 42);
  });

  document.querySelectorAll('.capability-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', (idx % 2) * 110 + 'ms');
  });

  document.querySelectorAll('.proof-cell').forEach(function (cell, idx) {
    cell.style.setProperty('--stagger-delay', idx * 90 + 'ms');
  });

  document.querySelectorAll('.dark-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', idx * 120 + 'ms');
  });

  document.documentElement.classList.add('js-motion-ready');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add('is-hero-loaded');
    });
  });

  const revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const pending = [];

    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top <= vh * 0.9) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('is-pending');
        pending.push(el);
      }
    });

    if (pending.length > 0) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-pending');
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
      );

      pending.forEach(function (el) { obs.observe(el); });

      function revealFallback() {
        const curH = window.innerHeight || document.documentElement.clientHeight;
        pending.forEach(function (el) {
          if (!el.classList.contains('is-pending')) return;
          if (el.getBoundingClientRect().top <= curH * 0.94) {
            el.classList.remove('is-pending');
            el.classList.add('is-visible');
            obs.unobserve(el);
          }
        });
      }

      window.addEventListener('scroll', revealFallback, { passive: true });
      window.addEventListener('resize', revealFallback, { passive: true });
    }
  }
})();

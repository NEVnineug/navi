/* NAVI — інтерактивність сайту. Без залежностей. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const cfg = window.NAVI_CONFIG || {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* приватний режим */ } },
  };
  const track = (event, data = {}) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event }, data));
  };

  /* ---------- UTM / джерело трафіку ---------- */
  try {
    const p = new URLSearchParams(location.search);
    const utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'].forEach((k) => { if (p.get(k)) utm[k] = p.get(k); });
    if (Object.keys(utm).length) sessionStorage.setItem('navi_utm', JSON.stringify(utm));
  } catch (e) { /* ignore */ }
  const getUtm = () => { try { return JSON.parse(sessionStorage.getItem('navi_utm') || '{}'); } catch (e) { return {}; } };

  /* ---------- Рік у футері ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Акція: показ до дати закінчення ---------- */
  const now = Date.now();
  $$('[data-promo], [data-promo-block]').forEach((el) => {
    const exp = Date.parse(el.dataset.expires || '');
    const expired = !isNaN(exp) && now > exp;
    if (el.hasAttribute('data-promo')) {
      el.hidden = expired || store.get('navi_promo_closed') === el.dataset.expires;
    } else if (expired) {
      el.hidden = true;
    }
  });
  $$('[data-promo-close]').forEach((b) => b.addEventListener('click', () => {
    const bar = b.closest('[data-promo]');
    bar.hidden = true;
    store.set('navi_promo_closed', bar.dataset.expires);
  }));

  /* ---------- Хедер ---------- */
  const header = $('[data-header]');
  const mbar = $('[data-mbar]');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (mbar) mbar.classList.toggle('is-visible', y > 420);
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- Мобільне меню ---------- */
  const mnav = $('[data-mnav]');
  const burger = $('[data-burger]');
  let lastFocus = null;
  const openMenu = () => {
    lastFocus = document.activeElement;
    mnav.hidden = false;
    requestAnimationFrame(() => mnav.classList.add('is-open'));
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setTimeout(() => { const f = $('nav a', mnav); if (f) f.focus(); }, 60);
  };
  const closeMenu = () => {
    mnav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => { mnav.hidden = true; }, reduceMotion ? 0 : 380);
    if (lastFocus) lastFocus.focus();
  };
  if (mnav && burger) {
    burger.addEventListener('click', openMenu);
    $$('[data-mnav-close]', mnav).forEach((b) => b.addEventListener('click', closeMenu));
    mnav.addEventListener('click', (e) => { if (e.target === mnav) closeMenu(); });
    $$('a', mnav).forEach((a) => a.addEventListener('click', () => { if (!mnav.hidden) closeMenu(); }));
    document.addEventListener('keydown', (e) => {
      if (mnav.hidden) return;
      if (e.key === 'Escape') closeMenu();
      if (e.key === 'Tab') {
        const f = $$('a, button', mnav).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    window.matchMedia('(min-width: 981px)').addEventListener('change', (m) => { if (m.matches && !mnav.hidden) closeMenu(); });
  }

  /* ---------- Діалог запису ---------- */
  const dlg = $('[data-enroll-dialog]');
  const openEnroll = (btn) => {
    const cat = btn.dataset.cat || '';
    const loc = btn.dataset.loc || '';
    track('enroll_open', { source: btn.dataset.source || '' });
    if (!dlg || typeof dlg.showModal !== 'function') {
      const f = $('[data-lead-form]');
      if (f) { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => $('input[name=name]', f).focus(), 400); }
      else location.href = 'kontakty.html';
      return;
    }
    const form = $('form', dlg);
    form.dataset.source = 'dialog:' + (btn.dataset.source || '');
    const sel = $('[data-cat-select]', dlg);
    if (sel) sel.value = cat;
    $$('input[name=location]', dlg).forEach((r) => { r.checked = !!loc && r.value === loc; });
    lastFocus = btn;
    dlg.showModal();
    document.body.classList.add('has-dialog');
    setTimeout(() => $('input[name=name]', dlg).focus(), 50);
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-enroll]');
    if (b) { e.preventDefault(); openEnroll(b); }
  });
  if (dlg) {
    const close = () => dlg.close();
    $$('[data-dialog-close]', dlg).forEach((b) => b.addEventListener('click', close));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
    dlg.addEventListener('close', () => { document.body.classList.remove('has-dialog'); if (lastFocus) lastFocus.focus(); });
  }

  /* ---------- Відкриття діалогу за ?zapys=B (для реклами) ---------- */
  try {
    const p = new URLSearchParams(location.search);
    if (p.has('zapys') && dlg) {
      const fake = document.createElement('button');
      fake.dataset.cat = (p.get('zapys') || '').toUpperCase();
      fake.dataset.source = 'url';
      setTimeout(() => openEnroll(fake), 400);
    }
  } catch (e) { /* ignore */ }

  /* ---------- Телефон: маска +38 (0XX) XXX-XX-XX ---------- */
  const digitsOf = (v) => {
    let d = v.replace(/\D/g, '');
    if (d.startsWith('38')) d = d.slice(2);            // код країни
    else if (d.startsWith('80') && d.length === 11) d = d.slice(1);
    if (d.startsWith('0380')) d = d.slice(3);           // «+38 (0» + повторно введене 380…
    if (d && d[0] !== '0') d = '0' + d;
    d = d.replace(/^0{2,}/, '0');                       // «+38 (0» + 0XX…
    return d.slice(0, 10);
  };
  const fmtPhone = (d) => {
    if (!d) return '';
    let s = '+38 (' + d.slice(0, 3);
    if (d.length >= 3) s += ') ' + d.slice(3, 6);
    if (d.length > 6) s += '-' + d.slice(6, 8);
    if (d.length > 8) s += '-' + d.slice(8, 10);
    return s;
  };
  $$('[data-phone]').forEach((inp) => {
    inp.addEventListener('focus', () => { if (!inp.value) inp.value = '+38 (0'; });
    inp.addEventListener('blur', () => { if (digitsOf(inp.value).length <= 1) inp.value = ''; });
    inp.addEventListener('input', (e) => {
      if (e.inputType && e.inputType.startsWith('delete')) return;
      inp.value = fmtPhone(digitsOf(inp.value));
    });
  });

  /* ---------- Валідація та відправка форм ---------- */
  const setError = (form, name, msg) => {
    const input = form.elements[name];
    const field = input && input.closest('.field');
    const out = $(`[data-error-for="${name}"]`, form);
    if (field) { field.classList.toggle('is-invalid', !!msg); field.classList.toggle('is-valid', !msg); }
    if (input) { input.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (out) { out.id = out.id || input.id + '-err'; input.setAttribute('aria-describedby', out.id); } }
    if (out) out.textContent = msg || '';
  };
  const validate = (form) => {
    let ok = true;
    const name = form.elements.name.value.trim();
    if (name.length < 2) { setError(form, 'name', 'Вкажіть, будь ласка, ваше ім’я'); ok = false; } else setError(form, 'name', '');
    const d = digitsOf(form.elements.phone.value);
    if (d.length !== 10) { setError(form, 'phone', 'Введіть номер повністю: +38 (0XX) XXX-XX-XX'); ok = false; } else setError(form, 'phone', '');
    return ok;
  };
  const collect = (form) => {
    const fd = new FormData(form);
    return Object.assign({
      name: (fd.get('name') || '').toString().trim(),
      phone: fmtPhone(digitsOf((fd.get('phone') || '').toString())),
      category: (fd.get('category') || '').toString(),
      location: (fd.get('location') || '').toString(),
      source: form.dataset.source || '',
      page: location.pathname.split('/').pop() || 'index.html',
      sent_at: new Date().toISOString(),
    }, getUtm());
  };
  const goThanks = () => { location.href = cfg.thankYouUrl || 'dyakuyemo.html'; };

  $$('[data-lead-form]').forEach((form) => {
    ['name', 'phone'].forEach((n) => {
      const el = form.elements[n];
      el.addEventListener('blur', () => { if (el.value) validate(form) || null; });
      el.addEventListener('input', () => { if (el.closest('.field').classList.contains('is-invalid')) validate(form); });
    });
    let started = false;
    form.addEventListener('focusin', () => { if (!started) { started = true; track('lead_form_start', { source: form.dataset.source }); } });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('.lead-form__status', form);
      status.textContent = ''; status.classList.remove('is-error');
      if (form.elements.company && form.elements.company.value) return; // бот
      if (!validate(form)) { const bad = $('.is-invalid input', form); if (bad) bad.focus(); return; }
      const data = collect(form);
      form.classList.add('is-loading');
      track('generate_lead', { source: data.source, category: data.category || 'none' });

      if (cfg.formEndpoint) {
        try {
          const isJson = cfg.formFormat !== 'form';
          const res = await fetch(cfg.formEndpoint, {
            method: 'POST',
            headers: isJson ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: isJson ? JSON.stringify(data) : new URLSearchParams(data).toString(),
            mode: isJson ? 'cors' : 'no-cors',
          });
          if (isJson && !res.ok) throw new Error('HTTP ' + res.status);
          goThanks();
        } catch (err) {
          form.classList.remove('is-loading');
          status.classList.add('is-error');
          status.innerHTML = 'Не вдалося надіслати заявку. Зателефонуйте нам: <a href="tel:+380984900990">+38 (098) 490-09-90</a>';
        }
        return;
      }

      // Резервний варіант без обробника: готовий лист у поштовому клієнті
      const body = [
        'Заявка на навчання з сайту NAVI',
        'Ім’я: ' + data.name,
        'Телефон: ' + data.phone,
        data.category ? 'Категорія: ' + data.category : '',
        data.location ? 'Локація: ' + data.location : '',
        'Сторінка: ' + data.page + ' (' + data.source + ')',
      ].filter(Boolean).join('\n');
      const mail = cfg.fallbackEmail || 'avtoshkola.navi@gmail.com';
      window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Заявка на навчання — ' + data.name) + '&body=' + encodeURIComponent(body);
      form.classList.remove('is-loading');
      status.innerHTML = 'Відкрили лист із вашою заявкою — залишилось натиснути «Надіслати». Або зателефонуйте: <a href="tel:+380984900990">+38 (098) 490-09-90</a>';
    });
  });

  /* ---------- Трекінг дзвінків ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="tel:"]');
    if (a) track('phone_click', { phone: a.getAttribute('href') });
  });

  /* ---------- Фільтри (категорії / інструктори) ---------- */
  $$('[data-filters]').forEach((group) => {
    const scope = group.closest('.container') || document;
    const tiles = $$('[data-tiles] > li', scope);
    group.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      $$('[data-filter]', group).forEach((x) => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on); });
      const f = b.dataset.filter;
      tiles.forEach((t) => {
        const dim = f !== 'all' && t.dataset.group !== f && t.dataset.group !== 'any';
        t.classList.toggle('is-dim', dim);
        const link = $('a', t);
        if (link) { if (dim) link.setAttribute('tabindex', '-1'); else link.removeAttribute('tabindex'); }
        t.setAttribute('aria-hidden', dim ? 'true' : 'false');
      });
    });
  });

  /* ---------- Карти: завантаження за кліком ---------- */
  $$('[data-map-load]').forEach((b) => b.addEventListener('click', () => {
    const box = b.closest('[data-map]');
    const ifr = document.createElement('iframe');
    ifr.src = box.dataset.map;
    ifr.title = box.dataset.title || 'Карта';
    ifr.loading = 'lazy';
    ifr.referrerPolicy = 'no-referrer-when-downgrade';
    box.appendChild(ifr);
    box.closest('.loc').classList.add('is-map');
    track('map_open');
  }));

  /* ---------- Чек-лист документів ---------- */
  const list = $('[data-checklist]');
  if (list) {
    const prog = $('[data-docs-progress]');
    const boxes = $$('input[type=checkbox]', list);
    let saved = [];
    try { saved = JSON.parse(store.get('navi_docs') || '[]'); } catch (e) { saved = []; }
    boxes.forEach((b) => { b.checked = saved.includes(b.dataset.doc); });
    const upd = () => {
      const done = boxes.filter((b) => b.checked);
      store.set('navi_docs', JSON.stringify(done.map((b) => b.dataset.doc)));
      if (prog) {
        const all = done.length === boxes.length;
        prog.classList.toggle('is-done', all);
        prog.innerHTML = all ? '<b>✓</b> Усі документи готові — можна записуватися' : `<b>${done.length}</b> з ${boxes.length} готово`;
      }
    };
    list.addEventListener('change', upd);
    upd();
  }

  /* ---------- Активна категорія у навігації-переходах ---------- */
  const jump = $('[data-jump]');
  if (jump && 'IntersectionObserver' in window) {
    const links = $$('a', jump);
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.remove('is-active'));
        const a = map.get(en.target.id);
        if (a) { a.classList.add('is-active'); a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' }); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- Поява блоків під час скролу ---------- */
  if ('IntersectionObserver' in window && !reduceMotion) {
    const sel = ['.shead', '.ctile', '.incl', '.why__list li', '.stat', '.pcard', '.pricing__cta', '.person', '.loc', '.acc__item', '.final__in > *', '.cta-band__in > *', '.cost__row', '.install__steps li', '.age', '.check', '.re__table', '.clist li', '.promo-hero'];
    const els = $$(sel.join(','));
    els.forEach((el) => {
      el.setAttribute('data-reveal', '');
      const sib = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.transitionDelay = Math.min(sib, 6) * 60 + 'ms';
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const t = en.target;
        t.classList.add('is-in');
        io.unobserve(t);
        setTimeout(() => { t.style.transitionDelay = ''; }, 1200);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    $$('[data-reveal]').forEach((el) => io.observe(el));
    const rio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); rio.unobserve(en.target); } });
    }, { threshold: 0.3 });
    $$('[data-route]').forEach((r) => rio.observe(r));
  } else {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Нагору ---------- */
  $$('[data-to-top]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); }));
})();

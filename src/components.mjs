import { site, locations, categories, promo } from './data.mjs';
import { sprite, icon } from './icons.mjs';

export const nav = [
  { href: 'kategorii.html', label: 'Категорії' },
  { href: 'vartist.html', label: 'Вартість' },
  { href: 'vstup.html', label: 'Як вступити' },
  { href: 'instruktory.html', label: 'Інструктори' },
  { href: 'kontakty.html', label: 'Контакти' },
];

export const groupIcon = { moto: 'moto', car: 'car', truck: 'truck', bus: 'bus' };
export const catIcon = (c) => (c.code === 'CE' ? 'trailer' : groupIcon[c.group]);

export const phone = site.phones[0];

export const logo = (extra = '') => `<a class="logo${extra}" href="index.html" title="Автошкола NAVI — на головну">
  <span class="logo__mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 4 26 27l-10-5.2L6 27 16 4Z" fill="currentColor"/></svg></span>
  <span class="logo__word">NAVI<small>автошкола</small></span>
</a>`;

export const btn = ({ label, href, variant = 'primary', icon: ic, attrs = '', size = '' }) => {
  const cls = `btn btn--${variant}${size ? ' btn--' + size : ''}`;
  const inner = `<span>${label}</span>${ic ? icon(ic) : ''}`;
  return href
    ? `<a class="${cls}" href="${href}" ${attrs}>${inner}</a>`
    : `<button class="${cls}" type="button" ${attrs}>${inner}</button>`;
};

// Кнопка, що відкриває діалог запису (з опційною категорією)
export const enrollBtn = (label = 'Записатися на навчання', { cat = '', loc = '', variant = 'primary', size = '', ic = 'arrow', source = '' } = {}) =>
  btn({ label, variant, size, icon: ic, attrs: `data-enroll${cat ? ` data-cat="${cat}"` : ''}${loc ? ` data-loc="${loc}"` : ''}${source ? ` data-source="${source}"` : ''}` });

export const promoBar = () => `<aside class="promo-bar" aria-label="Акція" data-promo data-expires="${promo.expires}" hidden>
  <div class="container promo-bar__in">
    <p><span class="promo-bar__tag">Акція</span> ${promo.text}. <a href="vartist.html#akciya">Умови</a></p>
    <button class="promo-bar__close" type="button" aria-label="Закрити оголошення" data-promo-close>${icon('x')}</button>
  </div>
</aside>`;

export const header = (active) => `<a class="skip" href="#main">Перейти до змісту</a>
${promoBar()}
<header class="header" data-header>
  <div class="container header__in">
    ${logo()}
    <nav class="nav" aria-label="Головне меню">
      <ul>
        ${nav.map((n) => `<li><a href="${n.href}"${active === n.href ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
      </ul>
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="${phone.href}" data-track="phone">
        ${icon('phone')}<span><b>${phone.display}</b><small>${site.hours.days} ${site.hours.time}</small></span>
      </a>
      ${enrollBtn('Записатися', { size: 'sm', ic: '', source: 'header' })}
      <button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mnav" data-burger>${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" data-mnav hidden>
  <div class="mnav__panel" role="dialog" aria-modal="true" aria-label="Меню">
    <div class="mnav__top">${logo()}<button class="burger" type="button" aria-label="Закрити меню" data-mnav-close>${icon('x')}</button></div>
    <nav aria-label="Мобільне меню"><ul>
      <li><a href="index.html"${active === 'index.html' ? ' aria-current="page"' : ''}>Головна</a></li>
      ${nav.map((n) => `<li><a href="${n.href}"${active === n.href ? ' aria-current="page"' : ''}>${n.label}${icon('arrow')}</a></li>`).join('')}
    </ul></nav>
    <div class="mnav__bottom">
      ${enrollBtn('Записатися на навчання', { source: 'mobile-menu' })}
      ${site.phones.map((p) => `<a class="mnav__phone" href="${p.href}" data-track="phone">${icon('phone')} ${p.display}</a>`).join('')}
      <p class="mnav__hours">${site.hours.days} ${site.hours.time} · ${site.hours.weekend}</p>
    </div>
  </div>
</div>`;

const catOptions = (selected = '') =>
  `<option value="">Ще не визначився(-лась)</option>` +
  categories.map((c) => `<option value="${c.code}"${c.code === selected ? ' selected' : ''}>Категорія ${c.code} — ${c.title.toLowerCase()}</option>`).join('');

let formSeq = 0;
// Форма заявки. variant: 'full' (усі поля) | 'short' (ім'я + телефон)
export const leadForm = ({ variant = 'full', submit = 'Записатися', source = 'form', cat = '', dark = false } = {}) => {
  const id = `f${++formSeq}`;
  const full = variant === 'full';
  return `<form class="lead-form lead-form--${variant}${dark ? ' lead-form--dark' : ''}" data-lead-form data-source="${source}" novalidate>
  <div class="field">
    <label for="${id}-name">Ваше ім’я</label>
    <input id="${id}-name" name="name" type="text" autocomplete="given-name" placeholder="Наприклад, Олена" required minlength="2" maxlength="60">
    <p class="field__error" data-error-for="name"></p>
  </div>
  <div class="field">
    <label for="${id}-phone">Телефон</label>
    <input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required data-phone>
    <p class="field__error" data-error-for="phone"></p>
  </div>
  ${full ? `<div class="field">
    <label for="${id}-cat">Категорія</label>
    <div class="select"><select id="${id}-cat" name="category" data-cat-select>${catOptions(cat)}</select></div>
  </div>
  <fieldset class="field field--chips">
    <legend>Зручна локація</legend>
    <div class="chips">
      ${locations.map((l, i) => `<label class="chip"><input type="radio" name="location" value="${l.name}"><span>${l.name}</span></label>`).join('')}
      <label class="chip"><input type="radio" name="location" value="Не важливо"><span>Не важливо</span></label>
    </div>
  </fieldset>` : ''}
  <input type="text" name="company" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button class="btn btn--primary btn--block btn--lg" type="submit"><span>${submit}</span>${icon('arrow')}</button>
  <p class="lead-form__note">${icon('clock')} Передзвонимо в робочий час: ${site.hours.days} ${site.hours.time}. Натискаючи кнопку, ви погоджуєтесь на обробку персональних даних.</p>
  <div class="lead-form__status" role="status" aria-live="polite"></div>
</form>`;
};

export const enrollDialog = () => `<dialog class="dialog" data-enroll-dialog aria-labelledby="dlg-title">
  <div class="dialog__in">
    <button class="dialog__close" type="button" aria-label="Закрити" data-dialog-close>${icon('x')}</button>
    <p class="eyebrow">Запис на навчання</p>
    <h2 id="dlg-title" class="dialog__title">Залиште номер — підберемо категорію, локацію та назвемо вартість</h2>
    ${leadForm({ source: 'dialog' })}
    <p class="dialog__alt">Або зателефонуйте: <a href="${phone.href}" data-track="phone">${phone.display}</a></p>
  </div>
</dialog>`;

export const mobileBar = () => `<div class="mbar" data-mbar>
  <a class="mbar__call" href="${phone.href}" data-track="phone">${icon('phone')}<span>Подзвонити</span></a>
  <button class="mbar__cta" type="button" data-enroll data-source="mobile-bar"><span>Записатися</span>${icon('arrow')}</button>
</div>`;

export const footer = () => `<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        ${logo(' logo--light')}
        <p>${site.slogan}.</p>
        <ul class="socials" aria-label="Ми в соцмережах">
          ${site.socials.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.name.toLowerCase())}</a></li>`).join('')}
        </ul>
      </div>
      <nav class="footer__col" aria-label="Розділи сайту">
        <h2>Розділи</h2>
        <ul>${nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
      </nav>
      <div class="footer__col">
        <h2>Категорії</h2>
        <ul class="footer__cats">${categories.map((c) => `<li><a href="kategorii.html#cat-${c.code.toLowerCase()}">${c.code}</a></li>`).join('')}</ul>
      </div>
      <div class="footer__col footer__contacts">
        <h2>Контакти</h2>
        <ul>
          ${site.phones.map((p) => `<li><a href="${p.href}" data-track="phone">${p.display}</a></li>`).join('')}
          <li><a href="mailto:${site.email}">${site.email}</a></li>
          <li>${site.hours.days} ${site.hours.time}<br>${site.hours.weekend}</li>
        </ul>
      </div>
      <div class="footer__col">
        <h2>Адреси</h2>
        <ul>${locations.map((l) => `<li>${l.street}, ${l.detail}<br><span class="muted">${l.name}</span></li>`).join('')}</ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© <span data-year>2026</span> Автошкола NAVI, Хмельницький</p>
      <a href="#top" class="footer__up" data-to-top>Нагору ${icon('arrow')}</a>
    </div>
  </div>
</footer>`;

export const layout = ({ title, description, path, body, active = '', schema = null, noindex = false, bodyClass = '' }) => {
  formSeq = 0;
  const canonical = `${site.url}/${path === 'index.html' ? '' : path}`;
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>document.documentElement.classList.add('js')</script>
<title>${title}</title>
<meta name="description" content="${description}">
${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#17181C">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="Автошкола NAVI">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="assets/fonts/unbounded-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/onest-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/main.css">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
<script src="assets/js/config.js" defer></script>
<script src="assets/js/main.js" defer></script>
</head>
<body class="${bodyClass}" id="top">
${sprite}
${header(active)}
<main id="main">
${body}
</main>
${footer()}
${mobileBar()}
${enrollDialog()}
</body>
</html>
`;
};

export const pageHero = ({ crumbs, eyebrow, title, lead, aside = '' }) => `<section class="phero">
  <div class="phero__bg" aria-hidden="true"></div>
  <div class="container phero__in">
    <div>
      <nav class="crumbs" aria-label="Хлібні крихти"><ol>
        <li><a href="index.html">Головна</a></li>
        ${crumbs.map((c) => `<li>${c}</li>`).join('')}
      </ol></nav>
      ${eyebrow ? `<p class="eyebrow eyebrow--light">${eyebrow}</p>` : ''}
      <h1 class="phero__title">${title}</h1>
      ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
    </div>
    ${aside}
  </div>
</section>`;

export const ctaBand = ({ title = 'Готові почати? Залиште заявку — передзвонимо й усе розповімо', text = 'Підберемо категорію, зручну локацію та коробку передач, назвемо вартість і найближчий старт групи.', source = 'cta-band' } = {}) => `<section class="cta-band" aria-labelledby="cta-${source}">
  <div class="container cta-band__in">
    <div class="cta-band__copy">
      <h2 id="cta-${source}" class="h2">${title}</h2>
      <p>${text}</p>
      <a class="cta-band__phone" href="${phone.href}" data-track="phone">${icon('phone')} <span><small>Або зателефонуйте</small>${phone.display}</span></a>
    </div>
    <div class="cta-band__form">${leadForm({ variant: 'short', submit: 'Отримати консультацію', source })}</div>
  </div>
</section>`;

export const mapCard = (l) => {
  const q = encodeURIComponent(l.mapQuery);
  return `<article class="loc" id="loc-${l.id}">
  <div class="loc__map" data-map="https://www.google.com/maps?q=${q}&output=embed" data-title="Карта: ${l.street}">
    <div class="loc__map-art" aria-hidden="true">
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice"><defs><pattern id="g-${l.id}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="currentColor" stroke-opacity=".08"/></pattern></defs><rect width="400" height="240" fill="url(#g-${l.id})"/><path d="${l.id === 'monblan' ? 'M-10 170 C 90 150, 140 60, 230 80 S 360 40, 420 20' : 'M-10 60 C 80 90, 150 190, 240 150 S 350 180, 420 210'}" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="22" stroke-linecap="round"/><path d="${l.id === 'monblan' ? 'M60 -10 L 150 260' : 'M300 -10 L 230 260'}" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="14"/></svg>
      <span class="loc__pin">${icon('pin')}</span>
    </div>
    <button class="loc__map-btn" type="button" data-map-load>${icon('pin')} Показати на карті</button>
  </div>
  <div class="loc__body">
    <p class="loc__district">${l.name}</p>
    <h3 class="loc__street">${l.street}</h3>
    <p class="loc__detail">${l.detail}</p>
    <ul class="loc__meta">
      <li>${icon('clock')} ${site.hours.days} ${site.hours.time}</li>
    </ul>
    <div class="loc__actions">
      <a class="btn btn--ghost btn--sm" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener"><span>Прокласти маршрут</span>${icon('arrow-up-right')}</a>
      ${enrollBtn('Записатися сюди', { variant: 'link', ic: 'arrow', loc: l.name, source: 'location-' + l.id })}
    </div>
  </div>
</article>`;
};

export { icon, site, locations, categories, promo };

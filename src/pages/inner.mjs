import { layout, pageHero, enrollBtn, btn, icon, site, categories, locations, catIcon, mapCard, phone, ctaBand, leadForm, promo } from '../components.mjs';
import { instructors, faq, included, retraining, documents } from '../data.mjs';
import { orgSchema, faqSchema, crumbsSchema } from '../schema.mjs';

const accordion = (items) => `<div class="acc">${items.map((f, i) => `<details class="acc__item"${i === 0 ? ' open' : ''}><summary><span>${f.q}</span><span class="acc__ic" aria-hidden="true">${icon('plus')}</span></summary><div class="acc__body"><p>${f.a}</p></div></details>`).join('')}</div>`;

const ageGroups = [
  { age: 16, cats: ['A1', 'A'] },
  { age: 18, cats: ['B', 'C1', 'C'] },
  { age: 19, cats: ['CE'] },
  { age: 21, cats: ['D1', 'D'] },
];

/* ---------------- Категорії ---------------- */
export const kategorii = () => {
  const catBlock = (c) => `<article class="cat" id="cat-${c.code.toLowerCase()}" data-reveal>
    <div class="cat__plate"><span class="plate plate--xl" aria-hidden="true"><span>${c.code}</span>${icon(catIcon(c))}</span></div>
    <div class="cat__body">
      <h2 class="cat__title">Категорія ${c.code} <span>— ${c.title.toLowerCase()}</span></h2>
      <p class="cat__note">${c.note[0].toUpperCase() + c.note.slice(1)}</p>
      <dl class="cat__facts">
        <div><dt>${icon('user')} Мінімальний вік</dt><dd>з ${c.age} років</dd></div>
        <div><dt>${icon('calendar')} Термін навчання</dt><dd>${c.term ?? 'уточнюйте в адміністратора'}</dd></div>
      </dl>
      ${c.code === 'B' ? `<ul class="cat__plus"><li>${icon('board')} Теоретичний курс — 4 тижні, можна онлайн</li><li>${icon('gear')} Механіка, автомат або комбінація обох</li></ul>` : ''}
    </div>
    <div class="cat__side">
      ${enrollBtn(`Записатися на ${c.code}`, { cat: c.code, source: 'cat-' + c.code, size: 'block' })}
      ${btn({ label: 'Дізнатися вартість', variant: 'ghost', size: 'block', attrs: `data-enroll data-cat="${c.code}" data-source="cat-price-${c.code}"` })}
      <p class="cat__side-note">${icon('phone')} або <a href="${phone.href}" data-track="phone">${phone.display}</a></p>
    </div>
  </article>`;

  const body = `${pageHero({
    crumbs: ['Категорії'],
    eyebrow: '8 категорій посвідчення',
    title: 'Категорії навчання та терміни',
    lead: 'Від мопеда до автобуса: мінімальний вік, тривалість курсу та що входить у навчання — для кожної категорії.',
    aside: `<div class="phero__aside"><p class="phero__aside-t">Не знаєте, яку категорію обрати?</p><p>Адміністратор підкаже, яка категорія потрібна для вашого транспорту.</p>${enrollBtn('Отримати консультацію', { source: 'cats-hero' })}</div>`,
  })}
  <nav class="jump" aria-label="Перейти до категорії" data-jump>
    <div class="container jump__in">
      ${categories.map((c) => `<a href="#cat-${c.code.toLowerCase()}">${c.code}</a>`).join('')}
      <a href="#perepidgotovka" class="jump__wide">Перепідготовка</a>
    </div>
  </nav>
  <section class="section section--tight" aria-label="Категорії">
    <div class="container">
      <div class="incl incl--top">
        <p class="incl__title">У навчання на кожну категорію входить:</p>
        <ul>${included.map((i) => `<li>${icon('check')} ${i}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="container cats">${categories.map(catBlock).join('')}</div>
  </section>
  <section class="section section--paper" id="perepidgotovka" aria-labelledby="re-title">
    <div class="container re">
      <div>
        <p class="eyebrow">Перепідготовка</p>
        <h2 id="re-title" class="h2">Вже маєте посвідчення? Відкрийте нову категорію швидше</h2>
        <p class="lead">Якщо вам потрібна нижча категорія, навчання скорочується до 2&nbsp;тижнів, а вартість буде нижчою.</p>
        ${enrollBtn('Дізнатися умови перепідготовки', { source: 'retraining' })}
      </div>
      <div class="re__table" role="table" aria-label="Терміни перепідготовки">
        <div class="re__row re__row--head" role="row"><span role="columnheader">Маєте</span><span role="columnheader">Отримуєте</span><span role="columnheader">Термін</span></div>
        ${retraining.map((r) => `<div class="re__row" role="row"><span role="cell"><b class="mini-plate">${r.from}</b></span><span role="cell">${icon('arrow')} <b class="mini-plate mini-plate--y">${r.to}</b></span><span role="cell">${r.term}</span></div>`).join('')}
      </div>
    </div>
  </section>
  ${ctaBand({ source: 'cats' })}`;

  return layout({
    title: 'Категорії навчання A1, A, B, C1, C, CE, D1, D — Автошкола NAVI Хмельницький',
    description: 'Терміни навчання та мінімальний вік для кожної категорії в автошколі NAVI: B — 10 тижнів з 18 років, A1 — 8 тижнів з 16 років, CE — 5 тижнів, D — 7 тижнів. Перепідготовка.',
    path: 'kategorii.html',
    active: 'kategorii.html',
    schema: [orgSchema(), crumbsSchema([{ name: 'Категорії', path: 'kategorii.html' }])],
    body,
  });
};

/* ---------------- Вартість ---------------- */
export const vartist = () => {
  const costFaq = faq.filter((f) => /коштує|частинами|не входить/.test(f.q));
  const body = `${pageHero({
    crumbs: ['Вартість'],
    eyebrow: 'Вартість і оплата',
    title: 'Прозора вартість без зайвих годин',
    lead: 'Теоретичний курс входить у вартість навчання, практику ви оплачуєте за кількістю годин, які потрібні саме вам. Є розстрочка.',
  })}
  <section class="section section--tight" id="akciya" aria-labelledby="promo-title" data-promo-block data-expires="${promo.expires}">
    <div class="container">
      <div class="promo-hero">
        <div class="promo-hero__copy">
          <p class="pcard__tag">Акція</p>
          <h2 id="promo-title" class="promo-hero__title">Вартість навчання лише <b>2000&nbsp;грн</b> до&nbsp;31&nbsp;грудня</h2>
          <p>Умови акції для вашої категорії уточнюйте в адміністратора — залиште номер, і ми передзвонимо.</p>
        </div>
        <div class="promo-hero__form">${leadForm({ variant: 'short', submit: 'Встигнути за акцією', source: 'promo-page' })}</div>
      </div>
    </div>
  </section>
  <section class="section section--tight" aria-labelledby="how-title">
    <div class="container">
      <div class="shead"><div><p class="eyebrow">З чого складається ціна</p><h2 id="how-title" class="h2">Як формується вартість</h2></div></div>
      <div class="cost">
        <div class="cost__row"><span class="cost__ic">${icon('board')}</span><div><h3>Теоретичний курс</h3><p>Входить у вартість навчання. Заняття в класі з наочними матеріалами та проєктором або онлайн по відеозв’язку.</p></div><span class="cost__val cost__val--ok">${icon('check')} У вартості</span></div>
        <div class="cost__row"><span class="cost__ic">${icon('steering')}</span><div><h3>Практичні заняття з водіння</h3><p>Розраховуються за кількістю годин, які потрібні саме вам. Механіка чи автомат — на ваш вибір.</p></div><span class="cost__val">За годинами</span></div>
        <div class="cost__row"><span class="cost__ic">${icon('badge')}</span><div><h3>Внутрішні іспити, свідоцтво, організація іспиту в СЦ МВС</h3><p>Входять у навчання для кожної категорії. Іспит у сервісному центрі МВС складаєте в складі групи.</p></div><span class="cost__val cost__val--ok">${icon('check')} У навчанні</span></div>
        <div class="cost__row cost__row--muted"><span class="cost__ic">${icon('doc')}</span><div><h3>Медична довідка та державний податок на посвідчення</h3><p>Не входять у вартість навчання й оплачуються окремо.</p></div><span class="cost__val">Окремо</span></div>
      </div>
    </div>
  </section>
  <section class="section section--navy" aria-labelledby="inst-title">
    <div class="container install">
      <div>
        <p class="eyebrow eyebrow--light">Розстрочка</p>
        <h2 id="inst-title" class="h2">Почніть навчання з 2000&nbsp;грн</h2>
        <p class="lead">Ми пропонуємо розстрочку за умови, що одразу ви оплачуєте 2000 гривень, а решту — поступово під час навчання.</p>
      </div>
      <ol class="install__steps">
        <li><span>1</span><div><b>2000 грн</b><p>при записі</p></div></li>
        <li><span>2</span><div><b>Решта суми</b><p>поступово, поки навчаєтесь</p></div></li>
        <li><span>3</span><div><b>Свідоцтво</b><p>після внутрішніх іспитів</p></div></li>
      </ol>
    </div>
  </section>
  <section class="section" aria-labelledby="cfaq-title">
    <div class="container faq">
      <div class="faq__head"><p class="eyebrow">Питання про оплату</p><h2 id="cfaq-title" class="h2">Скільки коштує саме для вас?</h2><p class="muted">Вартість залежить від категорії та кількості годин практики. Залиште заявку — адміністратор розрахує її для вас.</p>${enrollBtn('Розрахувати вартість', { source: 'cost-faq' })}</div>
      ${accordion(costFaq)}
    </div>
  </section>`;
  return layout({
    title: 'Вартість навчання в автошколі NAVI Хмельницький — акція та розстрочка',
    description: 'Скільки коштує навчання в автошколі NAVI: теорія входить у вартість, практика — за годинами. Розстрочка з першим внеском 2000 грн. Акція до 31 грудня.',
    path: 'vartist.html',
    active: 'vartist.html',
    schema: [orgSchema(), faqSchema(costFaq), crumbsSchema([{ name: 'Вартість', path: 'vartist.html' }])],
    body,
  });
};

/* ---------------- Як вступити ---------------- */
export const vstup = () => {
  const body = `${pageHero({
    crumbs: ['Як вступити'],
    eyebrow: 'Вступ до автошколи',
    title: 'Як вступити: вік, документи та кроки',
    lead: 'Усе, що потрібно підготувати до початку навчання, — на одній сторінці. Позначайте документи в чек-листі, щоб нічого не забути.',
  })}
  <section class="section section--tight" aria-labelledby="age-title">
    <div class="container">
      <div class="shead"><div><p class="eyebrow">Мінімальний вік</p><h2 id="age-title" class="h2">З якого віку можна навчатися</h2></div></div>
      <ol class="ages">
        ${ageGroups.map((g) => `<li class="age"><p class="age__n">${g.age}<span>років</span></p><p class="age__cats">${g.cats.map((c) => `<a class="mini-plate" href="kategorii.html#cat-${c.toLowerCase()}">${c}</a>`).join('')}</p></li>`).join('')}
      </ol>
    </div>
  </section>
  <section class="section section--paper" id="dokumenty" aria-labelledby="docs-title">
    <div class="container docs">
      <div>
        <p class="eyebrow">Документи</p>
        <h2 id="docs-title" class="h2">Що взяти з собою для початку навчання</h2>
        <p class="lead">Підготуйте ці документи — і можна починати.</p>
        <p class="docs__progress" data-docs-progress aria-live="polite"><b>0</b> з ${documents.length} готово</p>
      </div>
      <ul class="checklist" data-checklist>
        ${documents.map((d, i) => `<li><label class="check"><input type="checkbox" data-doc="${i}"><span class="check__box" aria-hidden="true">${icon('check')}</span><span class="check__t"><b>${d.title}</b><small>${d.text}</small></span></label></li>`).join('')}
      </ul>
    </div>
  </section>
  <section class="section section--navy steps-sec" aria-labelledby="st-title">
    <div class="container">
      <div class="shead shead--light"><div><p class="eyebrow eyebrow--light">Порядок навчання</p><h2 id="st-title" class="h2">Від заявки до іспиту в сервісному центрі МВС</h2></div></div>
      <ol class="route" data-route>
        <li class="route__step"><span class="route__n">01</span><h3>Заявка</h3><p>Залиште заявку на сайті або зателефонуйте — підберемо категорію, локацію й коробку передач.</p></li>
        <li class="route__step"><span class="route__n">02</span><h3>Документи</h3><p>Принесіть документи з чек-листа вище. Можлива розстрочка з першим внеском 2000 грн.</p></li>
        <li class="route__step"><span class="route__n">03</span><h3>Теорія</h3><p>У класі або онлайн по відеозв’язку. Для категорії B теоретичний курс триває 4 тижні.</p></li>
        <li class="route__step"><span class="route__n">04</span><h3>Практика</h3><p>Заняття з інструктором на механіці чи автоматі — оплачуєте потрібну кількість годин.</p></li>
        <li class="route__step"><span class="route__n">05</span><h3>Іспити</h3><p>Внутрішні іспити, свідоцтво про закінчення навчання та іспит у СЦ МВС у складі групи.</p></li>
      </ol>
    </div>
  </section>
  <section class="section" aria-labelledby="vfaq-title">
    <div class="container faq">
      <div class="faq__head"><p class="eyebrow">Питання та відповіді</p><h2 id="vfaq-title" class="h2">Часті питання</h2><p class="muted">Не знайшли відповіді? Зателефонуйте — адміністратор усе пояснить.</p><a class="faq__phone" href="${phone.href}" data-track="phone">${icon('phone')} ${phone.display}</a></div>
      ${accordion(faq)}
    </div>
  </section>
  ${ctaBand({ source: 'vstup' })}`;
  return layout({
    title: 'Як вступити до автошколи NAVI: документи, вік, етапи навчання',
    description: 'Документи для вступу до автошколи NAVI у Хмельницькому: копія паспорта, ідентифікаційного коду, 2 фото 3×4, медична довідка 083/о. Мінімальний вік для категорій та етапи навчання.',
    path: 'vstup.html',
    active: 'vstup.html',
    schema: [orgSchema(), faqSchema(faq), crumbsSchema([{ name: 'Як вступити', path: 'vstup.html' }])],
    body,
  });
};

/* ---------------- Інструктори ---------------- */
export const instruktory = () => {
  const body = `${pageHero({
    crumbs: ['Інструктори та автопарк'],
    eyebrow: 'Команда та техніка',
    title: 'Інструктори та автопарк',
    lead: 'Наші інструктори та викладачі проходять вимогливий відбір під час набору на роботу, а також регулярно переатестовуються.',
  })}
  <section class="section section--tight" aria-labelledby="ins-title">
    <div class="container">
      <div class="shead"><div><p class="eyebrow">Інструктори з водіння</p><h2 id="ins-title" class="h2">Оберіть механіку чи автомат</h2></div>
        <div class="filters" role="group" aria-label="Фільтр інструкторів" data-filters="people">
          <button type="button" class="filter is-active" data-filter="all" aria-pressed="true">Усі</button>
          <button type="button" class="filter" data-filter="Механіка" aria-pressed="false">Механіка</button>
          <button type="button" class="filter" data-filter="Автомат" aria-pressed="false">Автомат</button>
        </div>
      </div>
      <ul class="people people--lg" data-tiles>
        ${instructors.map((p) => `<li class="person" data-group="${p.gearbox}">
          <span class="person__ava" aria-hidden="true">${p.name[0]}</span>
          <div><h3>${p.name}</h3><p class="person__role">Інструктор на ${p.gearbox === 'Автомат' ? 'автоматі' : 'механіці'}</p><p><span class="tag${p.gearbox === 'Автомат' ? ' tag--auto' : ''}">${p.gearbox}</span>${p.car ? `<span class="person__car">${icon('car')} ${p.car}</span>` : ''}</p></div>
        </li>`).join('')}
      </ul>
    </div>
  </section>
  <section class="section section--paper" aria-labelledby="fleet-title">
    <div class="container why">
      <div class="why__head">
        <p class="eyebrow">Автопарк і класи</p>
        <h2 id="fleet-title" class="h2">Безпечні авто та комфортні умови для навчання</h2>
        ${enrollBtn('Записатися на практику', { source: 'fleet' })}
      </div>
      <ol class="why__list">
        <li><span class="why__ic">${icon('car')}</span><div><h3>Власний автопарк</h3><p>Ми маємо власний автопарк, тож для занять з водіння завжди є велика кількість автомобілів.</p></div></li>
        <li><span class="why__ic">${icon('wrench')}</span><div><h3>Регулярний техогляд</h3><p>Кожен автомобіль регулярно проходить обов’язковий технічний огляд.</p></div></li>
        <li><span class="why__ic">${icon('pedals')}</span><div><h3>Дублююче керування</h3><p>Усі наші автомобілі оснащені спеціальними системами дублюючого керування.</p></div></li>
        <li><span class="why__ic">${icon('gear')}</span><div><h3>Механіка або автомат</h3><p>Ви маєте можливість вибору між механічною та автоматичною коробкою передач або можете комбінувати обидва варіанти.</p></div></li>
        <li><span class="why__ic">${icon('board')}</span><div><h3>Просторі навчальні класи</h3><p>Приміщення просторі та зручні; на теорії використовуємо плакати з дорожніми знаками та проєктор.</p></div></li>
        <li><span class="why__ic">${icon('video')}</span><div><h3>Теорія онлайн</h3><p>Якщо захворіли чи зайняті, до теоретичних занять можна підключитися віддалено по відеозв’язку.</p></div></li>
      </ol>
    </div>
  </section>
  ${ctaBand({ source: 'team', title: 'Хочете навчатися на механіці чи автоматі?', text: 'Залиште номер — підберемо інструктора з потрібною коробкою передач і зручну локацію.' })}`;
  return layout({
    title: 'Інструктори та автопарк — Автошкола NAVI Хмельницький',
    description: 'Інструктори автошколи NAVI на механіці та автоматі, власний автопарк з дублюючим керуванням, регулярний техогляд, просторі класи та теорія онлайн.',
    path: 'instruktory.html',
    active: 'instruktory.html',
    schema: [orgSchema(), crumbsSchema([{ name: 'Інструктори', path: 'instruktory.html' }])],
    body,
  });
};

/* ---------------- Контакти ---------------- */
export const kontakty = () => {
  const body = `${pageHero({
    crumbs: ['Контакти'],
    eyebrow: 'Контакти',
    title: 'Приходьте, телефонуйте, пишіть',
    lead: `Дві локації в Хмельницькому. Працюємо ${site.hours.days} з ${site.hours.time.replace('–', ' до ')}, ${site.hours.weekend.toLowerCase()}.`,
  })}
  <section class="section section--tight" aria-labelledby="ct-title">
    <div class="container contacts">
      <div class="contacts__info">
        <h2 id="ct-title" class="sr-only">Контактні дані</h2>
        <ul class="clist">
          ${site.phones.map((p) => `<li><span class="clist__ic">${icon('phone')}</span><div><small>${p.label} телефон</small><a href="${p.href}" data-track="phone">${p.display}</a></div></li>`).join('')}
          <li><span class="clist__ic">${icon('mail')}</span><div><small>Email</small><a href="mailto:${site.email}">${site.email}</a></div></li>
          <li><span class="clist__ic">${icon('clock')}</span><div><small>Графік роботи</small><span>${site.hours.days} ${site.hours.time}<br>${site.hours.weekend}</span></div></li>
        </ul>
        <div class="contacts__soc">
          <p class="muted">Ми в соцмережах</p>
          <ul class="socials socials--dark">${site.socials.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.name.toLowerCase())}</a></li>`).join('')}</ul>
        </div>
      </div>
      <div class="contacts__form">
        <p class="eyebrow">Заявка на навчання</p>
        <h2 class="h3">Залиште номер — передзвонимо в робочий час</h2>
        ${leadForm({ source: 'contacts' })}
      </div>
    </div>
  </section>
  <section class="section section--paper" aria-labelledby="addr-title">
    <div class="container">
      <div class="shead"><div><p class="eyebrow">Адреси</p><h2 id="addr-title" class="h2">Де нас знайти</h2></div></div>
      <div class="locs">${locations.map(mapCard).join('')}</div>
    </div>
  </section>`;
  return layout({
    title: 'Контакти автошколи NAVI Хмельницький — адреси, телефон, графік',
    description: 'Автошкола NAVI: вул. Степана Бандери, 2/1А, офіс 314 (ТРЦ «Монблан») та вул. Панаса Мирного, 18В (Озерна). Телефон +38 (098) 490-09-90. Пн–Пт 09:00–18:00.',
    path: 'kontakty.html',
    active: 'kontakty.html',
    schema: [orgSchema(), crumbsSchema([{ name: 'Контакти', path: 'kontakty.html' }])],
    body,
  });
};

/* ---------------- Дякуємо ---------------- */
export const dyakuyemo = () => layout({
  title: 'Дякуємо за заявку — Автошкола NAVI',
  description: 'Заявку отримано. Адміністратор автошколи NAVI передзвонить вам у робочий час.',
  path: 'dyakuyemo.html',
  noindex: true,
  body: `<section class="thanks">
    <div class="container thanks__in">
      <span class="thanks__ic">${icon('check')}</span>
      <h1 class="h1">Дякуємо! Заявку отримано</h1>
      <p class="lead">Адміністратор передзвонить вам у робочий час: ${site.hours.days} ${site.hours.time}. Якщо питання термінове — телефонуйте.</p>
      <div class="thanks__actions">
        <a class="btn btn--primary btn--lg" href="${phone.href}" data-track="phone">${icon('phone')}<span>${phone.display}</span></a>
        ${btn({ label: 'Підготувати документи', href: 'vstup.html#dokumenty', variant: 'ghost', icon: 'arrow' })}
      </div>
    </div>
  </section>`,
});

/* ---------------- 404 ---------------- */
export const notFound = () => layout({
  title: 'Сторінку не знайдено — Автошкола NAVI',
  description: 'Такої сторінки немає. Поверніться на головну автошколи NAVI.',
  path: '404.html',
  noindex: true,
  body: `<section class="thanks">
    <div class="container thanks__in">
      <p class="nf">404</p>
      <h1 class="h1">Схоже, ви з’їхали з маршруту</h1>
      <p class="lead">Такої сторінки немає. Поверніться на головну або оберіть потрібний розділ.</p>
      <div class="thanks__actions">
        ${btn({ label: 'На головну', href: 'index.html', icon: 'arrow' })}
        ${btn({ label: 'Категорії навчання', href: 'kategorii.html', variant: 'ghost', icon: 'arrow' })}
      </div>
    </div>
  </section>`,
});

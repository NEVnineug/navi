import { layout, leadForm, enrollBtn, btn, icon, site, categories, locations, catIcon, mapCard, phone, promo } from '../components.mjs';
import { instructors, faq, included } from '../data.mjs';
import { orgSchema, faqSchema } from '../schema.mjs';

const hero = () => `<section class="hero" aria-labelledby="hero-title">
  <div class="hero__bg" aria-hidden="true"><div class="hero__road"></div></div>
  <div class="container hero__in">
    <div class="hero__copy">
      <p class="hero__kicker"><span class="dot" aria-hidden="true"></span> Автошкола в Хмельницькому · <span class="nw">категорії A1–CE</span></p>
      <h1 id="hero-title" class="hero__title">Ваша <span class="mark">впевненість</span><br> та безпека<br> на&nbsp;дорозі</h1>
      <p class="hero__lead">Автошкола NAVI готує водіїв категорій A1, A, B, C1, C, CE, D1 та D. Теорія — у класі або онлайн, практика — на механіці чи автоматі з власного автопарку.</p>
      <div class="hero__ctas">
        ${enrollBtn('Записатися на навчання', { size: 'lg', source: 'hero' })}
        <a class="hero__call" href="${phone.href}" data-track="phone">${icon('phone')}<span><small>Пн–Пт 09:00–18:00</small>${phone.display}</span></a>
      </div>
      <ul class="hero__facts">
        <li><b>90%+</b><span>студентів складають теорію та практику в&nbsp;СЦ МВС з першої спроби</span></li>
        <li><b>10 тиж.</b><span>повний курс категорії B, з них 4&nbsp;тижні — теорія</span></li>
        <li><b>2</b><span>локації: ТРЦ «Монблан» та&nbsp;мікрорайон Озерна</span></li>
      </ul>
    </div>
    <div class="hero__card" id="zapys">
      <div class="hero__card-head">
        <p class="eyebrow">Безкоштовна консультація</p>
        <h2 class="hero__card-title">Дізнайтеся вартість і найближчий старт групи</h2>
      </div>
      ${leadForm({ source: 'hero-form', submit: 'Отримати консультацію' })}
    </div>
  </div>
</section>`;

const catTile = (c) => `<li class="ctile${c.code === 'B' ? ' ctile--feature' : ''}" data-group="${c.group}">
  <a href="kategorii.html#cat-${c.code.toLowerCase()}" class="ctile__link">
    <span class="plate" aria-hidden="true"><span>${c.code}</span>${icon(catIcon(c))}</span>
    <span class="ctile__body">
      <span class="ctile__title"><span class="sr-only">Категорія ${c.code}: </span>${c.title}</span>
      <span class="ctile__meta"><span>з ${c.age} років</span><span>${c.term ?? 'термін уточнюйте'}</span></span>
      ${c.code === 'B' ? `<span class="ctile__extra">${icon('check')} Теорія — 4 тижні, можна онлайн<br>${icon('check')} Механіка, автомат або обидві<br>${icon('check')} Авто з дублюючим керуванням</span>` : ''}
    </span>
    <span class="ctile__go" aria-hidden="true">${icon('arrow')}</span>
  </a>
</li>`;

const cats = () => `<section class="section section--paper" id="kategorii" aria-labelledby="cats-title">
  <div class="container">
    <div class="shead">
      <div>
        <p class="eyebrow">Категорії навчання</p>
        <h2 id="cats-title" class="h2">Оберіть, на чому хочете їздити</h2>
      </div>
      <div class="filters" role="group" aria-label="Фільтр категорій" data-filters>
        <button type="button" class="filter is-active" data-filter="all" aria-pressed="true">Усі</button>
        <button type="button" class="filter" data-filter="moto" aria-pressed="false">Мото</button>
        <button type="button" class="filter" data-filter="car" aria-pressed="false">Легкові</button>
        <button type="button" class="filter" data-filter="truck" aria-pressed="false">Вантажні</button>
        <button type="button" class="filter" data-filter="bus" aria-pressed="false">Автобуси</button>
      </div>
    </div>
    <ul class="ctiles" data-tiles>${categories.map(catTile).join('')}
      <li class="ctile ctile--cta" data-group="any">
        <div class="ctile__link">
          <span class="ctile__q" aria-hidden="true">?</span>
          <span class="ctile__body"><span class="ctile__title">Не знаєте, яку категорію обрати?</span><span class="ctile__hint">Адміністратор підкаже, яка потрібна саме вам</span></span>
          ${enrollBtn('Отримати консультацію', { variant: 'dark', size: 'sm', source: 'cat-help' })}
        </div>
      </li></ul>
    <div class="incl">
      <p class="incl__title">У кожну категорію входить:</p>
      <ul>${included.map((i) => `<li>${icon('check')} ${i}</li>`).join('')}</ul>
      ${btn({ label: 'Терміни та умови всіх категорій', href: 'kategorii.html', variant: 'link', icon: 'arrow' })}
    </div>
  </div>
</section>`;

const why = () => `<section class="section" aria-labelledby="why-title">
  <div class="container why">
    <div class="why__head">
      <p class="eyebrow">Чому NAVI</p>
      <h2 id="why-title" class="h2">Навчаємо так, щоб за кермом ви почувалися впевнено</h2>
      <div class="stat">
        <p class="stat__num">90<span>%+</span></p>
        <p class="stat__text">наших студентів успішно складають як теоретичний, так і практичний іспит у сервісному центрі МВС з першої спроби</p>
      </div>
    </div>
    <ol class="why__list">
      <li><span class="why__ic">${icon('badge')}</span><div><h3>Інструктори з відбором і переатестацією</h3><p>Наші інструктори та викладачі проходять вимогливий відбір під час набору на роботу і регулярно переатестовуються.</p></div></li>
      <li><span class="why__ic">${icon('car')}</span><div><h3>Власний автопарк</h3><p>Ми маємо власний автопарк, тож для занять з водіння завжди є велика кількість автомобілів.</p></div></li>
      <li><span class="why__ic">${icon('pedals')}</span><div><h3>Дублююче керування</h3><p>Усі навчальні автомобілі оснащені спеціальними системами дублюючого керування — інструктор підстрахує.</p></div></li>
      <li><span class="why__ic">${icon('gear')}</span><div><h3>Механіка, автомат або обидві</h3><p>Обирайте коробку передач, яка вам потрібна, або комбінуйте обидва варіанти.</p></div></li>
      <li><span class="why__ic">${icon('video')}</span><div><h3>Теорія онлайн, якщо не можете прийти</h3><p>Захворіли чи зайняті — підключайтеся до теоретичних занять віддалено по відеозв’язку.</p></div></li>
      <li><span class="why__ic">${icon('wrench')}</span><div><h3>Справні авто та комфортні класи</h3><p>Кожен автомобіль регулярно проходить обов’язковий техогляд. Класи просторі, з наочними матеріалами та проєктором.</p></div></li>
    </ol>
  </div>
</section>`;

const steps = () => `<section class="section section--navy steps-sec" aria-labelledby="steps-title">
  <div class="container">
    <div class="shead shead--light">
      <div>
        <p class="eyebrow eyebrow--light">Маршрут до посвідчення</p>
        <h2 id="steps-title" class="h2">Від заявки до іспиту — 5 зрозумілих кроків</h2>
      </div>
      ${btn({ label: 'Документи для вступу', href: 'vstup.html', variant: 'ghost-light', icon: 'arrow' })}
    </div>
    <ol class="route" data-route>
      <li class="route__step"><span class="route__n">01</span><h3>Заявка</h3><p>Залиште заявку або зателефонуйте — підберемо категорію, локацію й коробку передач.</p></li>
      <li class="route__step"><span class="route__n">02</span><h3>Документи</h3><p>Копії паспорта та коду, 2 фото 3×4 і медична довідка форми 083/о.</p></li>
      <li class="route__step"><span class="route__n">03</span><h3>Теорія</h3><p>Заняття в класі з проєктором або онлайн. Для категорії B — 4&nbsp;тижні.</p></li>
      <li class="route__step"><span class="route__n">04</span><h3>Практика</h3><p>Водіння з інструктором на механіці чи автоматі, на авто з дублюючим керуванням.</p></li>
      <li class="route__step"><span class="route__n">05</span><h3>Іспити</h3><p>Внутрішні іспити, свідоцтво про закінчення та іспит у СЦ МВС у складі групи.</p></li>
    </ol>
  </div>
</section>`;

const price = () => `<section class="section section--paper" id="vartist" aria-labelledby="price-title">
  <div class="container">
    <div class="shead">
      <div>
        <p class="eyebrow">Вартість і оплата</p>
        <h2 id="price-title" class="h2">Платите за теорію та лише ті години практики, які потрібні вам</h2>
      </div>
    </div>
    <div class="pricing">
      <article class="pcard pcard--promo" data-promo-block data-expires="${promo.expires}">
        <p class="pcard__tag">Акція</p>
        <p class="pcard__big">2000 <span>грн</span></p>
        <p class="pcard__lead">${promo.text}.</p>
        <p class="pcard__small">Деталі та умови для вашої категорії уточнюйте в адміністратора.</p>
        ${enrollBtn('Встигнути за акцією', { variant: 'dark', source: 'promo' })}
      </article>
      <article class="pcard">
        <span class="pcard__ic">${icon('board')}</span>
        <h3>Теорія — у вартості навчання</h3>
        <p>Теоретичний курс входить у вартість навчання. Практичні заняття розраховуються за кількістю годин, які потрібні саме вам.</p>
        <ul class="ticks"><li>${icon('check')} Внутрішні іспити</li><li>${icon('check')} Свідоцтво про закінчення</li><li>${icon('check')} Організація іспиту в СЦ МВС</li></ul>
      </article>
      <article class="pcard">
        <span class="pcard__ic">${icon('wallet')}</span>
        <h3>Розстрочка</h3>
        <div class="split">
          <div><b>2000 грн</b><span>одразу</span></div>
          <span class="split__arrow" aria-hidden="true">${icon('arrow')}</span>
          <div><b>Решта</b><span>поступово під час навчання</span></div>
        </div>
        <p class="pcard__small">Окремо оплачуються: медична довідка та державний податок на посвідчення водія.</p>
      </article>
    </div>
    <div class="pricing__cta">
      <p>Точна вартість залежить від категорії та кількості практичних годин.</p>
      ${enrollBtn('Розрахувати вартість для мене', { source: 'pricing' })}
      ${btn({ label: 'Детальніше про оплату', href: 'vartist.html', variant: 'link', icon: 'arrow' })}
    </div>
  </div>
</section>`;

const team = () => `<section class="section" aria-labelledby="team-title">
  <div class="container">
    <div class="shead">
      <div>
        <p class="eyebrow">Інструктори</p>
        <h2 id="team-title" class="h2">Люди, які посадять вас за кермо</h2>
      </div>
      ${btn({ label: 'Інструктори та автопарк', href: 'instruktory.html', variant: 'link', icon: 'arrow' })}
    </div>
    <ul class="people">
      ${instructors.map((p) => `<li class="person">
        <span class="person__ava" aria-hidden="true">${p.name[0]}</span>
        <div><h3>${p.name}</h3><p><span class="tag${p.gearbox === 'Автомат' ? ' tag--auto' : ''}">${p.gearbox}</span>${p.car ? `<span class="person__car">${p.car}</span>` : ''}</p></div>
      </li>`).join('')}
    </ul>
  </div>
</section>`;

const where = () => `<section class="section section--paper" id="adresy" aria-labelledby="loc-title">
  <div class="container">
    <div class="shead">
      <div>
        <p class="eyebrow">Де навчатися</p>
        <h2 id="loc-title" class="h2">Дві локації — оберіть ближчу до дому чи роботи</h2>
      </div>
      <p class="shead__aside">${icon('clock')} ${site.hours.days} ${site.hours.time}<br><span class="muted">${site.hours.weekend}</span></p>
    </div>
    <div class="locs">${locations.map(mapCard).join('')}</div>
  </div>
</section>`;

const faqSec = () => `<section class="section" aria-labelledby="faq-title">
  <div class="container faq">
    <div class="faq__head">
      <p class="eyebrow">Питання та відповіді</p>
      <h2 id="faq-title" class="h2">Що зазвичай питають перед записом</h2>
      <p class="muted">Не знайшли відповіді? Зателефонуйте — адміністратор усе пояснить.</p>
      <a class="faq__phone" href="${phone.href}" data-track="phone">${icon('phone')} ${phone.display}</a>
    </div>
    <div class="acc">${faq.slice(0, 7).map((f, i) => `<details class="acc__item"${i === 0 ? ' open' : ''}><summary><span>${f.q}</span><span class="acc__ic" aria-hidden="true">${icon('plus')}</span></summary><div class="acc__body"><p>${f.a}</p></div></details>`).join('')}</div>
  </div>
</section>`;

const reviews = () => `<section class="reviews" aria-labelledby="rev-title">
  <div class="container reviews__in">
    <div class="reviews__stars" aria-hidden="true">${icon('star')}${icon('star')}${icon('star')}${icon('star')}${icon('star')}</div>
    <h2 id="rev-title" class="reviews__title">Про NAVI залишили велику кількість позитивних відгуків</h2>
    <a class="btn btn--ghost" href="${site.reviewsUrl}" target="_blank" rel="noopener"><span>Читати відгуки учнів</span>${icon('arrow-up-right')}</a>
  </div>
</section>`;

const finalCta = () => `<section class="final" aria-labelledby="final-title">
  <div class="container final__in">
    <div class="final__copy">
      <p class="eyebrow eyebrow--dark">Запис відкрито</p>
      <h2 id="final-title" class="final__title">Зробіть перший крок до свого посвідчення</h2>
      <p>Залиште номер — передзвонимо, підберемо групу та розповімо про вартість і розстрочку.</p>
    </div>
    <div class="final__form">${leadForm({ variant: 'short', submit: 'Записатися', source: 'final' })}</div>
  </div>
</section>`;

export default () =>
  layout({
    title: 'Автошкола NAVI Хмельницький — курси водіння A1, A, B, C, CE, D',
    description: 'Автошкола NAVI у Хмельницькому: навчання на категорії A1, A, B, C1, C, CE, D1, D. Механіка або автомат, теорія онлайн, розстрочка. ТРЦ «Монблан» та Озерна. Запис: +38 (098) 490-09-90.',
    path: 'index.html',
    active: 'index.html',
    bodyClass: 'is-home',
    schema: [orgSchema(), faqSchema(faq.slice(0, 7))],
    body: [hero(), cats(), why(), steps(), price(), team(), reviews(), where(), faqSec(), finalCta()].join('\n'),
  });

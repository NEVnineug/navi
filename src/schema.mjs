import { site, locations, categories } from './data.mjs';

export const orgSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'DrivingSchool',
  name: 'Автошкола NAVI',
  url: site.url + '/',
  logo: site.url + '/apple-touch-icon.png',
  image: site.url + '/assets/img/og.png',
  email: site.email,
  telephone: site.phones.map((p) => p.href.replace('tel:', '')),
  slogan: site.slogan,
  areaServed: 'Хмельницький',
  sameAs: site.socials.map((s) => s.href),
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  }],
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${locations[0].street.replace('вул. ', 'вулиця ')}, ${locations[0].detail}`,
    addressLocality: 'Хмельницький',
    addressCountry: 'UA',
  },
  department: locations.slice(1).map((l) => ({
    '@type': 'DrivingSchool',
    name: `Автошкола NAVI — ${l.name}`,
    telephone: site.phones[0].href.replace('tel:', ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${l.street.replace('вул. ', 'вулиця ')}, ${l.detail}`,
      addressLocality: 'Хмельницький',
      addressCountry: 'UA',
    },
  })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Категорії навчання',
    itemListElement: categories.map((c) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Course', name: `Навчання на категорію ${c.code}`, description: `${c.title}. Вік — з ${c.age} років.${c.term ? ' Термін — ' + c.term + '.' : ''}`, provider: { '@type': 'Organization', name: 'Автошкола NAVI' } },
    })),
  },
});

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const crumbsSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Головна', path: '' }, ...items].map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.url}/${it.path}`,
  })),
});

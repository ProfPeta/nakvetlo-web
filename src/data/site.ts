// Jediný zdroj pravdy pro NAP (Name/Address/Phone), otevírací dobu a služby.
// Měnit jen tady – propisuje se do patičky, kontaktu, schema.org i „Teď otevřeno“.

export const site = {
  name: 'Nakvetlo',
  legalName: 'Nakvetlo s.r.o.',
  tagline: 'Květinářství v Praze 6 – Liboc',
  phone: '+420 737 905 005',
  phoneHref: 'tel:+420737905005',
  email: 'info@nakvetlo.cz',
  address: {
    street: 'Evropská 200a/28',
    zip: '161 00',
    city: 'Praha 6',
    district: 'Liboc',
  },
  geo: { lat: 50.09288, lng: 14.32581 },
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=50.09288,14.32581',
  parking: 'Parkování přímo před prodejnou',
  social: {
    instagram: 'https://www.instagram.com/nakvetlo.cz/',
    facebook: 'https://www.facebook.com/nakvetlo',
  },
  // Rozvoz zajišťuje Wolt (hodnocení 9,4/10). Ceny ověřeny na Woltu 12/2026 – před spuštěním potvrdit s klientem.
  wolt: 'https://wolt.com/cs/cze/prague/venue/nakvetlo',
  priceFrom: { bouquet: 650, box: 450 },
} as const;

// 0 = neděle … 6 = sobota
export const weeklyHours: Record<number, [string, string] | null> = {
  0: ['09:00', '17:00'],
  1: ['08:00', '19:00'],
  2: ['08:00', '19:00'],
  3: ['08:00', '19:00'],
  4: ['08:00', '19:00'],
  5: ['08:00', '19:00'],
  6: ['09:00', '17:00'],
};

// Výjimky – klíč MM-DD, null = zavřeno
export const specialHours: Record<string, [string, string] | null> = {
  '12-24': ['09:00', '14:00'],
  '12-25': null,
  '12-26': ['09:00', '14:00'],
  '01-01': null,
};

export const hoursSummary = [
  { label: 'Po – Pá', value: '8:00 – 19:00' },
  { label: 'So – Ne', value: '9:00 – 17:00' },
  { label: '24. a 26. 12.', value: '9:00 – 14:00' },
  { label: '25. 12. a 1. 1.', value: 'zavřeno' },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  lead: string;
  body: string[];
  folder: string;
  cover: number; // index fotky (1-based) použité jako náhled
  cta: 'visit' | 'inquiry';
  seasonal?: boolean;
};

export const services: Service[] = [
  {
    slug: 'kytice',
    title: 'Kytice a dárkové květiny',
    short: 'Řezané květiny, kytice na přání i květinové boxy.',
    lead: 'Narozeniny, poděkování, omluva nebo jen tak. Kytici uvážeme na počkání podle vaší představy a rozpočtu.',
    body: [
      'Řezané květiny skladujeme ve speciálním chladicím boxu s řízenou teplotou a vlhkostí, aby vám vydržely co nejdéle.',
      'Vybrat si můžete z hotových kytic v prodejně, nebo nám zavolejte a připravíme ji předem – stačí říct barvy, příležitost a částku.',
    ],
    folder: 'rezane',
    cover: 6,
    cta: 'visit',
  },
  {
    slug: 'pokojove-rostliny',
    title: 'Pokojové rostliny',
    short: 'Zelené i kvetoucí rostliny s výběrem obalů a květináčů.',
    lead: 'Rostliny do bytu i kanceláře, včetně dekoračních obalů, ve kterých rovnou dobře vypadají.',
    body: [
      'Poradíme, co se hodí na světlo, do stínu nebo pro začátečníky. Rostlinu vám rovnou přesadíme do vybraného obalu.',
      'V sezóně nabízíme hrnkové květiny a osazení truhlíků na balkon.',
    ],
    folder: 'pokojove',
    cover: 1,
    cta: 'visit',
  },
  {
    slug: 'dekoracni-vence',
    title: 'Dekorační věnce',
    short: 'Věnce na dveře a na stůl pro každé roční období.',
    lead: 'Ručně vázané věnce ze sušených i živých materiálů – na jaro, léto, podzim i zimu.',
    body: [
      'Každý věnec je originál. Vybírat můžete z aktuální nabídky v prodejně, nebo si nechte uvázat věnec na míru do svého interiéru.',
    ],
    folder: 'vence',
    cover: 2,
    cta: 'visit',
  },
  {
    slug: 'aranzmany',
    title: 'Květinové aranžmá',
    short: 'Aranžmá do misek, květináčů a na stůl.',
    lead: 'Živá aranžmá jako dárek nebo ozdoba stolu – od drobných misek po velké sestavy pro firmy a akce.',
    body: [
      'Aranžmá připravujeme podle sezóny: cibuloviny na jaře, letní luční směsi, podzimní tóny i svíčkové kompozice.',
    ],
    folder: 'aranze',
    cover: 5,
    cta: 'inquiry',
  },
  {
    slug: 'susene-kvetiny',
    title: 'Trvanlivá aranž a sušina',
    short: 'Sušené a trvanlivé květiny, které vydrží měsíce.',
    lead: 'Pro ty, kdo chtějí květiny bez starostí. Sušené a stabilizované květiny vydrží měsíce bez vody.',
    body: [
      'Hodí se do interiéru, kanceláří i jako dárek do míst, kde by živé květiny dlouho nevydržely.',
    ],
    folder: 'susina',
    cover: 3,
    cta: 'visit',
  },
  {
    slug: 'svatby',
    title: 'Svatební květiny',
    short: 'Kytice pro nevěstu, korsáže, výzdoba obřadu i hostiny.',
    lead: 'Svatební floristiku připravujeme na míru – od kytice pro nevěstu po výzdobu celé svatby.',
    body: [
      'Začínáme nezávaznou konzultací, kde probereme termín, styl, barvy a rozpočet. Pošlete nám poptávku a ozveme se.',
      'Doporučujeme ozvat se alespoň 2–3 měsíce před svatbou, v hlavní sezóně dříve.',
    ],
    folder: 'svatby',
    cover: 1,
    cta: 'inquiry',
  },
  {
    slug: 'smutecni-floristika',
    title: 'Smuteční květiny',
    short: 'Smuteční věnce, kytice a srdce včetně stuhy s textem.',
    lead: 'Pomůžeme vám důstojně se rozloučit. Smuteční věnce, kytice a srdce připravíme včetně stuhy s vlastním textem.',
    body: [
      'Stačí zavolat nebo napsat – domluvíme podobu, barvy, text na stuhu a termín vyzvednutí.',
      'Nabízíme také hřbitovní sortiment a dekorace na hrob.',
    ],
    folder: 'smutecni',
    cover: 3,
    cta: 'inquiry',
  },
  {
    slug: 'advent',
    title: 'Advent a Vánoce',
    short: 'Adventní věnce, svícny a vánoční dekorace.',
    lead: 'Adventní věnce a vánoční aranžmá vážeme od listopadu. Klasické, přírodní i moderní.',
    body: [
      'Věnec si můžete vybrat hotový nebo si nechat uvázat podle svých barev. Ve vánočním týdnu máme upravenou otevírací dobu.',
    ],
    folder: 'advent',
    cover: 5,
    cta: 'visit',
    seasonal: true,
  },
];

export const offerList = [
  'čerstvé řezané květiny',
  'pokojové rostliny a dekorační obaly',
  'hrnkové květiny a osazování truhlíků',
  'floristika – dárková, svatební, smuteční',
  'dekorační věnce na každou sezónu',
  'dárky – svíčky WoodWick',
  'umělé květiny a dekorace',
  'hřbitovní sortiment',
];

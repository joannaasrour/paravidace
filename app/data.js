// ---------- EDIT YOUR CONTENT HERE ----------
// Photos go in the public/img folder. Refer to them as "/img/file-name.jpg".

// Big slideshow at the top. pos = which part of the photo stays visible ("50% 50%" = centre).
export const HERO_PHOTOS = [
  { src: '/img/starbucks-zalka-2.jpg', pos: '50% 60%' },
  { src: '/img/mango-souks-5.jpg', pos: '50% 62%' },
  { src: '/img/bershka-souks-1.jpg', pos: '50% 45%' },
  { src: '/img/mango-souks-4.jpg', pos: '50% 60%' },
  { src: '/img/starbucks-zalka-4.jpg', pos: '50% 55%' },
];

// Photo in the About section.
export const ABOUT_PHOTO = '/img/boggi-souks-5.jpg';

// Projects. sector: Retail, Restaurants, Supermarkets, Commercial or Residential.
// status: "Completed" or "Upcoming". services: any of Architecture, Engineering, Contracting, Consultancy.
// img: "" shows a placeholder. gallery: extra photos shown on the project's page. logo: brand logo shown when there is no photo yet (logoBg: tile colour, optional).
// A brand with several branches gets a "locations" list instead of one location:
// each branch is { name: 'Branch name', img: '/img/photo.jpg', map: 'Google Maps link (optional)' }.
export const PROJECTS = [
  {
    name: 'Starbucks', thumb: '/img/starbucks-zalka-front.jpg', thumbPos: '38% 50%', location: 'Zalka', country: 'Lebanon', sector: 'Restaurants', status: 'Completed', services: [],
    img: '/img/starbucks-zalka-1.jpg',
    gallery: ['/img/starbucks-zalka-2.jpg', '/img/starbucks-zalka-3.jpg', '/img/starbucks-zalka-4.jpg', '/img/starbucks-zalka-5.jpg', '/img/starbucks-zalka-6.jpg', '/img/starbucks-zalka-7.jpg', '/img/starbucks-zalka-8.jpg', '/img/starbucks-zalka-9.jpg'], galleryTall: true,
  },
  {
    name: 'Pull&Bear', thumb: '/img/pull-and-bear-souks-4.jpg', thumbPos: '50% 55%', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [], img: '/img/pull-and-bear-souks-1.jpg',
    locations: [
      { name: 'Beirut Souks', img: '/img/pull-and-bear-souks-1.jpg' },
      { name: 'Le Mall Dbayeh', img: '/img/pull-and-bear.jpg' },
      { name: 'Kaslik', img: '' },
      { name: 'City Centre Beirut', img: '' },
      { name: 'ABC Verdun', img: '' },
    ],
    gallery: ['/img/pull-and-bear-souks-2.jpg', '/img/pull-and-bear-souks-3.jpg', '/img/pull-and-bear-souks-4.jpg', '/img/pull-and-bear-souks-5.jpg'], galleryTall: true,
  },
  {
    name: 'Bershka', thumb: '/img/bershka-souks-1.jpg', thumbPos: '50% 42%', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [], img: '/img/bershka-souks-1.jpg',
    locations: [
      { name: 'Beirut Souks', img: '/img/bershka-souks-1.jpg' },
      { name: 'City Centre Beirut', img: '/img/bershka-city-centre.jpg' },
      { name: 'Le Mall Dbayeh (2 projects)', img: '/img/bershka.jpg' },
      { name: 'ABC Achrafieh', img: '' },
    ],
    gallery: ['/img/bershka-souks-2.jpg', '/img/bershka-souks-3.jpg', '/img/bershka-souks-4.jpg', '/img/bershka-souks-5.jpg'], galleryTall: true,
  },
  {
    name: 'Salsa Jeans', thumb: '/img/salsa-jeans-4.jpg', thumbPos: '50% 60%', location: 'Le Mall Dbayeh', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [], img: '/img/salsa-jeans.jpg',
    gallery: ['/img/salsa-jeans-2.jpg', '/img/salsa-jeans-3.jpg', '/img/salsa-jeans-4.jpg', '/img/salsa-jeans-5.jpg'], galleryTall: true,
  },
  {
    name: "Malik's", thumb: '/img/maliks-mansourieh.jpg', thumbPos: '55% 45%', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [], img: '',
    locations: [
      { name: 'Mansourieh', img: '/img/maliks-mansourieh.jpg' },
      { name: 'Naameh', img: '', map: 'https://maps.app.goo.gl/rfckfH9QEbBAp8Yo8' },
      { name: 'Saida', img: '' },
      { name: 'Jbeil', img: '' },
      { name: 'Zouk', img: '' },
      { name: 'Spinneys Antelias', img: '' },
      { name: 'Spinneys Koura', img: '' },
      { name: 'Jdeideh', img: '' },
    ],
  },
  {
    name: 'LC Waikiki', thumb: '/img/lc-waikiki.jpg', thumbPos: '66% 50%', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [], img: '/img/lc-waikiki.jpg',
    locations: [
      { name: 'City Centre Beirut', img: '' },
      { name: 'Hamra', img: '' },
      { name: 'City Mall', img: '' },
      { name: 'Zahle', img: '' },
      { name: 'Tripoli', img: '' },
      { name: 'Tyre (Sour)', img: '' },
      { name: 'Le Mall', img: '' },
    ],
  },
  { name: 'Miniso', thumb: '/img/miniso-thumb.jpg', thumbPos: '50% 30%', location: 'ABC Verdun', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [], img: '/img/miniso.jpg' },
  {
    name: 'Decathlon', thumb: '/img/decathlon-cyprus-5.jpg', thumbPos: '50% 50%', location: 'Cyprus', country: '', sector: 'Retail', status: 'Completed', services: [],
    img: '/img/decathlon-cyprus-1.jpg',
    gallery: ['/img/decathlon-cyprus-2.jpg', '/img/decathlon-cyprus-3.jpg', '/img/decathlon-cyprus-4.jpg', '/img/decathlon-cyprus-5.jpg'],
  },
  {
    name: 'Mango', thumb: '/img/mango-souks-2.jpg', thumbPos: '50% 45%', location: 'Beirut Souks', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [],
    img: '/img/mango-souks-1.jpg',
    gallery: ['/img/mango-souks-2.jpg', '/img/mango-souks-3.jpg', '/img/mango-souks-4.jpg', '/img/mango-souks-5.jpg'], galleryTall: true,
  },
  {
    name: 'Stradivarius', thumb: '/img/stradivarius-souks-3.jpg', thumbPos: '50% 70%', location: 'Beirut Souks', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [],
    img: '/img/stradivarius-souks-1.jpg',
    gallery: ['/img/stradivarius-souks-2.jpg', '/img/stradivarius-souks-3.jpg', '/img/stradivarius-souks-4.jpg', '/img/stradivarius-souks-5.jpg'], galleryTall: true,
  },
  {
    name: 'Boggi Milano', thumb: '/img/boggi-souks-1.jpg', thumbPos: '50% 60%', location: 'Beirut Souks', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [],
    img: '/img/boggi-souks-1.jpg',
    gallery: ['/img/boggi-souks-2.jpg', '/img/boggi-souks-3.jpg', '/img/boggi-souks-4.jpg', '/img/boggi-souks-5.jpg'],
  },
  { name: 'Oysho', thumb: '/img/oysho-city-centre.jpg', thumbPos: '50% 45%', location: 'City Centre Beirut', country: 'Lebanon', sector: 'Retail', status: 'Completed', services: [], img: '/img/oysho-city-centre.jpg' },
  { name: 'Luisa Spagnoli', location: 'Cyprus', country: '', sector: 'Retail', status: 'Upcoming', services: [], img: '', logo: '/img/logo-luisa-spagnoli.png' },
  { name: 'APM Monaco', location: 'Romania', country: '', sector: 'Retail', status: 'Upcoming', services: [], img: '', logo: '/img/logo-apm-monaco.png', logoBg: '#081631' },
];

// Contact details (an empty value shows a grey placeholder).
export const CONTACT = {
  instagram: '@paravidace',
  phone: '+961 76 723 444',
  whatsapp: 'https://wa.me/96176723444',
  landline: '+961 4 723 444',
  email: 'info@paravidagroup.com',
  office: 'Para Vida Bldg, 6th floor, Bsalim, Metn, Lebanon',
  map: 'https://www.google.com/maps/search/?api=1&query=Bsalim%2C%20Metn%2C%20Lebanon',
};

// ---------- helpers (no need to edit) ----------
export const slugOf = (p) => p.slug || p.name.toLowerCase().replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const isMulti = (p) => Array.isArray(p.locations) && p.locations.length > 1;
// small square photo on project cards (falls back to the main photo)
export const thumbOf = (p) => p.thumb || coverOf(p);
export const coverOf = (p) => p.img || (isMulti(p) && (p.locations.find((l) => l.img) || {}).img) || '';
export const placeOf = (p) => (isMulti(p) ? `${p.locations.length} locations` : p.location);
export const countryOf = (p) => p.country || (p.location === 'Cyprus' || p.location === 'Romania' ? p.location : '');
export const SECTOR_ORDER = ['Retail', 'Restaurants', 'Supermarkets', 'Commercial', 'Residential'];
export const whereOf = (p) => {
  const c = countryOf(p);
  if (isMulti(p)) return `${p.locations.length} locations${c ? ' · ' + c : ''}`;
  return [p.location, p.country].filter(Boolean).join(', ');
};

// Home page selection: projects ticked "Show on the home page" in the admin panel, in their order.
// Without any ticked, the Beirut Souks stores come first.
const FIRST = ['Starbucks', 'Stradivarius', 'Boggi Milano', 'Mango', 'Pull&Bear', 'Bershka', 'Oysho', 'Salsa Jeans', 'Decathlon'];
export const rankOf = (p) => {
  if (p.featured) return typeof p.order === 'number' ? p.order : 50;
  const i = FIRST.indexOf(p.name);
  return i < 0 ? 999 : 100 + i;
};
export const featuredOf = (projects, max = 12) => {
  const done = projects.filter((p) => p.status !== 'Upcoming' && coverOf(p));
  const anyTicked = done.some((p) => p.featured);
  const pool = anyTicked ? done.filter((p) => p.featured) : done;
  return [...pool].sort((a, b) => rankOf(a) - rankOf(b)).slice(0, max);
};

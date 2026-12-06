export const site = {
  name: 'Kayallan Consult & Childcare',
  shortName: 'Kayallan',
  tagline: 'Consulting today. Nurturing tomorrow.',
  description:
    'Ofsted-registered childcare for children aged 0 to 16, and expert consultancy, in South London. Early Years, After School Care and Holiday Club for families, plus business, policy and compliance support for nurseries, schools and small businesses.',
  founder: 'Kay Freeman Alan',
  phone: '+44 7392 845816',
  phoneHref: 'tel:+447392845816',
  whatsapp: 'https://wa.me/447392845816',
  landline: '020 7582 2493',
  landlineHref: 'tel:+442075822493',
  email: 'kayalan797@gmail.com',
  instagram: '@alaykayy',
  instagramHref: 'https://instagram.com/alaykayy',
  ofsted: '2872792',
  company: { name: 'Kayallan Consult Ltd', number: '17015056' },
  address: {
    line1: '206 Harvard House',
    line2: 'Doddington Grove',
    city: 'London',
    postcode: 'SE17 3TE',
  },
  mapQuery: '206 Harvard House, Doddington Grove, London SE17 3TE',
}

export const whatsappWith = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`

/** Pre-filled WhatsApp messages. Written the way a parent would actually text. */
export const waMessages = {
  general: 'Hi Kay, I came across your website and have a quick question.',
  visit: 'Hi Kay, I found you through your website and would love to come and see the setting. When would be a good time to visit?',
}

export const nav = [
  { href: '/childcare', label: 'Childcare' },
  { href: '/consultancy', label: 'Consultancy' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
]

export const childcareProgrammes = [
  {
    slug: 'early-years',
    title: 'Early Years',
    age: 'Ages 0–5',
    image: '/images/early-years.jpg',
    summary:
      'Gentle, play-led days for babies, toddlers and pre-schoolers, guided by the Early Years Foundation Stage.',
    points: ['Key person for every child', 'Play-based learning & early literacy', 'Daily updates for parents'],
  },
  {
    slug: 'after-school',
    title: 'After School Care',
    age: 'Ages 5–16',
    image: '/images/after-school.jpg',
    summary:
      'A calm, friendly place to land after the school day, with homework time, healthy snacks and plenty of play.',
    points: ['Homework support', 'Healthy snacks', 'Creative & active play'],
  },
  {
    slug: 'holiday-club',
    title: 'Holiday Club',
    age: 'Ages 5–16 · school holidays',
    image: '/images/holiday-club.jpg',
    summary:
      'Themed weeks full of arts, games and new friends, so the holidays are fun for children and easy for parents.',
    points: ['Themed activity weeks', 'Arts, crafts & games', 'Healthy meals & snacks'],
  },
]

export const everyDay = [
  { title: 'Nutritious meals', text: 'Balanced meals and healthy snacks, with allergies and preferences respected.' },
  { title: 'Learning through play', text: 'Fun, educational activities that build confidence, language and curiosity.' },
  { title: 'Experienced, caring staff', text: 'A qualified, DBS-checked team who get to know every child well.' },
  { title: 'Safe, secure setting', text: 'An Ofsted-registered environment with safety built into every routine.' },
]

export const consultancyServices = [
  {
    title: 'Business Consultancy',
    text: 'Clear, practical advice for small businesses and new ventures, from structure and operations to growth.',
  },
  {
    title: 'Education & Childcare Support',
    text: 'Guidance for nurseries, childminders and settings on quality, registration and day-to-day practice.',
  },
  {
    title: 'Policy Development & Compliance',
    text: 'Policies and procedures written for your setting, kept current and ready for inspection.',
  },
  {
    title: 'Training & Development',
    text: 'Workshops and coaching that build confident, capable teams.',
  },
  {
    title: 'Family Support Guidance',
    text: 'Friendly, confidential guidance for parents and carers navigating childcare and education.',
  },
  {
    title: 'Strategic Planning',
    text: 'Plans with real priorities, timelines and measures, so your next step is obvious.',
  },
]

export const values = [
  { title: 'Safety first', text: 'Every routine, room and relationship starts with keeping children safe.' },
  { title: 'Qualified professionals', text: 'Experienced, trained people in childcare and in consultancy.' },
  { title: 'Child-focused', text: 'We plan around each child: their pace, interests and wellbeing.' },
  { title: 'Flexible & reliable', text: 'Care and advice that fits real family and business life.' },
  { title: 'Community minded', text: 'Rooted in South London, and proud to support the families and businesses around us.' },
]

export const faqs = [
  {
    q: 'Are you Ofsted registered?',
    a: `Yes. Kayallan is registered with Ofsted (registration number ${site.ofsted}).`,
  },
  {
    q: 'What ages do you care for?',
    a: 'We care for children from birth right up to 16. Babies, toddlers and pre-schoolers (0–5) join our Early Years care, and school-age children (5–16) join After School Care and Holiday Club.',
  },
  {
    q: 'Are meals included?',
    a: 'Yes, we provide nutritious meals and healthy snacks, and we always work around allergies and dietary needs.',
  },
  {
    q: 'How do I arrange a visit?',
    a: 'Send us a message on WhatsApp, call, or use the enquiry form. We’ll find a time for you to come and see us.',
  },
  {
    q: 'Who is the consultancy for?',
    a: 'Childcare settings, schools, small businesses and families who want practical, experienced guidance.',
  },
]

export const gallery = [
  { src: '/images/g-1.jpg', alt: 'A child painting with bright colours', tag: 'Creative', w: 1200, h: 1500 },
  { src: '/images/g-2.jpg', alt: 'A tower of picture blocks', tag: 'Play', w: 1200, h: 900 },
  { src: '/images/g-3.jpg', alt: 'Children reading and writing together', tag: 'Learning', w: 1200, h: 1200 },
  { src: '/images/g-4.jpg', alt: 'A proud little boy flexing outdoors', tag: 'Outdoors', w: 1200, h: 1500 },
  { src: '/images/g-5.jpg', alt: 'A toddler exploring books and toys', tag: 'Play', w: 1200, h: 900 },
  { src: '/images/g-6.jpg', alt: 'Craft table with pens and paints', tag: 'Creative', w: 1200, h: 1200 },
  { src: '/images/g-7.jpg', alt: 'Children at a celebration', tag: 'Play', w: 1200, h: 900 },
  { src: '/images/g-8.jpg', alt: 'Children running and laughing outside', tag: 'Outdoors', w: 1200, h: 1500 },
  { src: '/images/g-9.jpg', alt: 'A baby enjoying a snack', tag: 'Play', w: 1200, h: 1200 },
]

// Public URL of the site. Set NEXT_PUBLIC_SITE_URL once a domain is bought;
// until then, Vercel's own production address is used automatically.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL || // set automatically by Netlify
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '')

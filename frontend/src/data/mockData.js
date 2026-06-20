// Realistic mock property data. Image URLs use Unsplash source pattern.
// Shaped to mirror what a real REST response would look like, so swapping
// in real API calls later is a thin change in src/api/*, not a rewrite.

const img = (seed, w = 1200, h = 800) => `https://images.unsplash.com/${seed}?w=${w}&h=${h}&fit=crop&q=80`;

export const CATEGORIES = [
  { slug: 'residential', name: 'Residential', description: 'Family homes built for everyday living' },
  { slug: 'luxury', name: 'Luxury Homes', description: 'Statement properties in premier locations' },
  { slug: 'apartments', name: 'Apartments', description: 'Modern units in well-managed developments' },
  { slug: 'commercial', name: 'Commercial', description: 'Office, retail and mixed-use spaces' },
  { slug: 'lands', name: 'Lands', description: 'Titled plots ready to build or hold' },
  { slug: 'rentals', name: 'Rentals', description: 'Short and long-let homes, move-in ready' },
  { slug: 'investment', name: 'Investment Properties', description: 'Yield-focused opportunities with projected ROI' },
];

export const AGENTS = [
  {
    id: 'agt-01', name: 'Adaeze Okafor', title: 'Senior Property Advisor',
    email: 'adaeze.okafor@yesproperties.com', phone: '+234 803 401 2287',
    photo: img('photo-1573496359142-b8d87734a5a2', 300, 300),
    bio: 'Twelve years closing premium residential deals across Lagos and Abuja.',
    listingsCount: 14, rating: 4.9,
  },
  {
    id: 'agt-02', name: 'Tunde Bakare', title: 'Commercial Lead',
    email: 'tunde.bakare@yesproperties.com', phone: '+234 805 712 9043',
    photo: img('photo-1507003211169-0a1dd7228f2d', 300, 300),
    bio: 'Specialist in office, retail and mixed-use transactions.',
    listingsCount: 9, rating: 4.8,
  },
  {
    id: 'agt-03', name: 'Funmilayo Adeyemi', title: 'Investment Specialist',
    email: 'funmi.adeyemi@yesproperties.com', phone: '+234 802 556 7731',
    photo: img('photo-1580489944761-15a19d654956', 300, 300),
    bio: 'Helps investors evaluate yield, growth corridors and exit timing.',
    listingsCount: 11, rating: 5.0,
  },
  {
    id: 'agt-04', name: 'Chidi Eze', title: 'Residential Advisor',
    email: 'chidi.eze@yesproperties.com', phone: '+234 701 884 2210',
    photo: img('photo-1568602471122-7832951cc4c5', 300, 300),
    bio: 'Focused on first-time buyers and family relocations.',
    listingsCount: 17, rating: 4.7,
  },
];

export const PROPERTIES = [
  {
    id: 'prop-001', slug: 'lekki-waterview-villa', title: 'Lekki Waterview Villa',
    category: 'luxury', status: 'for-sale', price: 285000000, currency: 'NGN', priceLabel: '₦285,000,000',
    location: { area: 'Lekki Phase 1', city: 'Lagos', state: 'Lagos', lat: 6.4380, lng: 3.4720 },
    beds: 5, baths: 6, sizeSqm: 620, yearBuilt: 2022, parking: 4,
    images: [img('photo-1564013799919-ab600027ffc6'), img('photo-1600596542815-ffad4c1539a9'), img('photo-1600585154340-be6161a56a0c'), img('photo-1600210492486-724fe5c67fb0')],
    amenities: ['Private pool', 'Waterfront access', 'Smart home system', 'Backup power', 'Staff quarters', 'CCTV security'],
    description: 'A five-bedroom waterfront villa with private pool and direct lagoon access, finished to an international standard with full smart-home integration and round-the-clock estate security.',
    agentId: 'agt-01', featured: true, views: 1842, createdAt: '2026-04-02',
  },
  {
    id: 'prop-002', slug: 'banana-island-penthouse', title: 'Banana Island Penthouse',
    category: 'luxury', status: 'for-sale', price: 450000000, currency: 'NGN', priceLabel: '₦450,000,000',
    location: { area: 'Banana Island', city: 'Lagos', state: 'Lagos', lat: 6.4408, lng: 3.4534 },
    beds: 4, baths: 5, sizeSqm: 510, yearBuilt: 2023, parking: 3,
    images: [img('photo-1600607687939-ce8a6c25118c'), img('photo-1600566753086-00f18fb6b3ea'), img('photo-1600585152220-90363fe7e115')],
    amenities: ['Rooftop terrace', 'Private elevator', 'Gym access', 'Concierge service', 'Marina view'],
    description: 'Full-floor penthouse with panoramic marina views, private elevator access and a wraparound rooftop terrace built for entertaining.',
    agentId: 'agt-01', featured: true, views: 2203, createdAt: '2026-03-18',
  },
  {
    id: 'prop-003', slug: 'ikoyi-family-residence', title: 'Ikoyi Family Residence',
    category: 'residential', status: 'for-sale', price: 165000000, currency: 'NGN', priceLabel: '₦165,000,000',
    location: { area: 'Old Ikoyi', city: 'Lagos', state: 'Lagos', lat: 6.4541, lng: 3.4316 },
    beds: 4, baths: 4, sizeSqm: 380, yearBuilt: 2019, parking: 3,
    images: [img('photo-1600596542815-ffad4c1539a9'), img('photo-1600585154526-990dced4db0d'), img('photo-1600047509782-20d39509f26d')],
    amenities: ['Garden', 'Borehole', 'Generator house', 'Gated estate'],
    description: 'A well-maintained four-bedroom family home in a quiet, gated Ikoyi close, with mature garden grounds and reliable estate infrastructure.',
    agentId: 'agt-04', featured: false, views: 891, createdAt: '2026-04-10',
  },
  {
    id: 'prop-004', slug: 'victoria-island-office-suite', title: 'Victoria Island Office Suite',
    category: 'commercial', status: 'for-rent', price: 12000000, currency: 'NGN', priceLabel: '₦12,000,000/yr',
    location: { area: 'Victoria Island', city: 'Lagos', state: 'Lagos', lat: 6.4281, lng: 3.4219 },
    beds: 0, baths: 2, sizeSqm: 340, yearBuilt: 2018, parking: 8,
    images: [img('photo-1497366216548-37526070297c'), img('photo-1497366811353-6870744d04b2'), img('photo-1568992688065-536aad8a12f6')],
    amenities: ['24/7 power', 'Fibre internet', 'Conference rooms', 'Reception desk', 'Parking bay'],
    description: 'Grade-A office suite on a high floor with skyline views, full backup power and fibre connectivity already installed.',
    agentId: 'agt-02', featured: true, views: 654, createdAt: '2026-04-22',
  },
  {
    id: 'prop-005', slug: 'oniru-3bed-apartment', title: 'Oniru 3-Bed Apartment', 
    category: 'apartments', status: 'for-sale', price: 95000000, currency: 'NGN', priceLabel: '₦95,000,000',
    location: { area: 'Oniru', city: 'Lagos', state: 'Lagos', lat: 6.4351, lng: 3.4458 },
    beds: 3, baths: 3, sizeSqm: 210, yearBuilt: 2021, parking: 2,
    images: [img('photo-1502672260266-1c1ef2d93688'), img('photo-1493809842364-78817add7ffb'), img('photo-1502005229762-cf1b2da7c5d6')],
    amenities: ['Swimming pool', 'Gym', 'Estate security', 'Children play area'],
    description: 'Bright, contemporary three-bedroom apartment in a managed Oniru development with full estate amenities.',
    agentId: 'agt-04', featured: false, views: 1120, createdAt: '2026-04-05',
  },
  {
    id: 'prop-006', slug: 'ajah-2bed-flat-rental', title: 'Ajah 2-Bed Flat', 
    category: 'rentals', status: 'for-rent', price: 1800000, currency: 'NGN', priceLabel: '₦1,800,000/yr',
    location: { area: 'Ajah', city: 'Lagos', state: 'Lagos', lat: 6.4698, lng: 3.5852 },
    beds: 2, baths: 2, sizeSqm: 95, yearBuilt: 2020, parking: 1,
    images: [img('photo-1522708323590-d24dbb6b0267'), img('photo-1560185007-cde436f6a4d0')],
    amenities: ['Tiled compound', 'Borehole', 'Fenced compound'],
    description: 'Clean, move-in ready two-bedroom flat in a quiet Ajah close, ideal for young professionals.',
    agentId: 'agt-04', featured: false, views: 2310, createdAt: '2026-05-01',
  },
  {
    id: 'prop-007', slug: 'epe-titled-land', title: 'Epe Waterfront Land', 
    category: 'lands', status: 'for-sale', price: 28000000, currency: 'NGN', priceLabel: '₦28,000,000',
    location: { area: 'Epe', city: 'Lagos', state: 'Lagos', lat: 6.5832, lng: 3.9847 },
    beds: 0, baths: 0, sizeSqm: 1000, yearBuilt: null, parking: 0,
    images: [img('photo-1500382017468-9049fed747ef'), img('photo-1500382017304-bbe9eee37f76')],
    amenities: ['Governor\'s consent', 'Survey plan available', 'Waterfront frontage'],
    description: 'A titled 1,000 sqm waterfront plot with governor\'s consent in place, suitable for residential or resort development.',
    agentId: 'agt-03', featured: false, views: 432, createdAt: '2026-03-28',
  },
  {
    id: 'prop-008', slug: 'gwarinpa-duplex', title: 'Gwarinpa Detached Duplex',
    category: 'residential', status: 'for-sale', price: 120000000, currency: 'NGN', priceLabel: '₦120,000,000',
    location: { area: 'Gwarinpa', city: 'Abuja', state: 'FCT', lat: 9.1107, lng: 7.4165 },
    beds: 5, baths: 5, sizeSqm: 410, yearBuilt: 2020, parking: 4,
    images: [img('photo-1605146769289-440113cc3d00'), img('photo-1600566752355-35792bedcfea'), img('photo-1600573472550-8090b5e0745e')],
    amenities: ['BQ', 'Solar inverter', 'Gated estate', 'Paved road access'],
    description: 'Detached five-bedroom duplex with boys\' quarters in a well-developed Gwarinpa estate, finished to a high standard throughout.',
    agentId: 'agt-04', featured: true, views: 1567, createdAt: '2026-04-15',
  },
  {
    id: 'prop-009', slug: 'maitama-investment-tower', title: 'Maitama Investment Tower (Off-plan)',
    category: 'investment', status: 'for-sale', price: 38000000, currency: 'NGN', priceLabel: 'From ₦38,000,000',
    location: { area: 'Maitama', city: 'Abuja', state: 'FCT', lat: 9.0954, lng: 7.4951 },
    beds: 2, baths: 2, sizeSqm: 130, yearBuilt: 2027, parking: 1,
    images: [img('photo-1545324418-cc1a3fa10c00'), img('photo-1486406146926-c627a92ad1ab'), img('photo-1487958449943-2429e8be8625')],
    amenities: ['Projected 14% ROI', 'Flexible payment plan', 'Co-working lounge', 'Rooftop pool'],
    description: 'Off-plan units in a 22-storey mixed-use tower in Maitama, structured for investors with flexible installment terms and projected annual returns of 14%.',
    agentId: 'agt-03', featured: true, views: 3012, createdAt: '2026-02-20',
    investment: { expectedROI: 14, completionDate: '2027-12-01', minInvestment: 38000000, unitsAvailable: 26, unitsTotal: 80 },
  },
  {
    id: 'prop-010', slug: 'wuse-2-retail-plaza', title: 'Wuse II Retail Plaza Unit',
    category: 'commercial', status: 'for-rent', price: 8500000, currency: 'NGN', priceLabel: '₦8,500,000/yr',
    location: { area: 'Wuse II', city: 'Abuja', state: 'FCT', lat: 9.0833, lng: 7.4833 },
    beds: 0, baths: 1, sizeSqm: 180, yearBuilt: 2016, parking: 6,
    images: [img('photo-1441986300917-64674bd600d8'), img('photo-1555529669-e69e7aa0ba9a')],
    amenities: ['High foot traffic', 'Display frontage', 'Loading bay'],
    description: 'Ground-floor retail unit on a busy Wuse II corner, with wide display frontage and dedicated loading access.',
    agentId: 'agt-02', featured: false, views: 521, createdAt: '2026-04-28',
  },
  {
    id: 'prop-011', slug: 'chevron-3bed-terrace', title: 'Chevron 3-Bed Terrace',
    category: 'residential', status: 'for-sale', price: 78000000, currency: 'NGN', priceLabel: '₦78,000,000',
    location: { area: 'Chevron Drive', city: 'Lagos', state: 'Lagos', lat: 6.4496, lng: 3.5550 },
    beds: 3, baths: 4, sizeSqm: 220, yearBuilt: 2021, parking: 2,
    images: [img('photo-1600566752734-2a0cd584492d'), img('photo-1600573472591-ee6981cf35b3')],
    amenities: ['Estate playground', 'Gated estate', 'Paved roads'],
    description: 'Modern three-bedroom terrace house in a fast-growing Chevron Drive estate, close to the Lekki-Epe expressway.',
    agentId: 'agt-04', featured: false, views: 743, createdAt: '2026-04-19',
  },
  {
    id: 'prop-012', slug: 'asokoro-luxury-mansion', title: 'Asokoro Luxury Mansion',
    category: 'luxury', status: 'for-sale', price: 620000000, currency: 'NGN', priceLabel: '₦620,000,000',
    location: { area: 'Asokoro', city: 'Abuja', state: 'FCT', lat: 9.0337, lng: 7.5274 },
    beds: 7, baths: 8, sizeSqm: 980, yearBuilt: 2023, parking: 6,
    images: [img('photo-1600596542815-ffad4c1539a9'), img('photo-1600585154363-67eb9ce75ab7'), img('photo-1600210491892-03d54c0aaf87')],
    amenities: ['Cinema room', 'Indoor pool', 'Wine cellar', 'Helipad-ready', 'Staff quarters', 'Smart home'],
    description: 'An exceptional seven-bedroom diplomatic-zone mansion with private cinema, indoor pool and full smart-home automation.',
    agentId: 'agt-01', featured: true, views: 4102, createdAt: '2026-01-30',
  },
];

export const TESTIMONIALS = [
  { id: 1, name: 'Ifeoma Nwosu', role: 'Homeowner, Lekki', quote: 'YES Properties found us a home in three weeks that matched everything on our list, including the things we hadn\'t said out loud yet.', avatar: img('photo-1580489944761-15a19d654956', 120, 120) },
  { id: 2, name: 'Segun Olawale', role: 'Investor', quote: 'The investment team walked me through real numbers, not just glossy renders. I knew exactly what I was buying into.', avatar: img('photo-1507003211169-0a1dd7228f2d', 120, 120) },
  { id: 3, name: 'Amaka Chukwu', role: 'First-time buyer', quote: 'Patient, transparent, and never pushy. They answered every question, even the ones that probably sounded basic.', avatar: img('photo-1573496359142-b8d87734a5a2', 120, 120) },
];

export const BLOG_POSTS = [
  {
    id: 'post-1', slug: 'lagos-property-market-q2-2026', title: 'Lagos Property Market: What Q2 2026 Tells Us',
    category: 'Market Insights', excerpt: 'Mainland prices held steady while island properties saw renewed investor interest. Here\'s what\'s actually driving demand.',
    image: img('photo-1486325212027-8081e485255e'), author: 'Funmilayo Adeyemi', date: '2026-05-10', readMins: 6,
    body: [
      'Mainland Lagos held price levels through the second quarter while the islands — Lekki Phase 1, Ikoyi, Banana Island — saw a renewed wave of investor interest, much of it from diaspora buyers re-entering the market after a quiet 2025.',
      'The driver isn\'t speculative. Rental yields on well-located four-bedroom homes in Lekki Phase 1 have stabilized in a range attractive enough that buyers are treating these purchases as income assets first, lifestyle purchases second.',
      'Commercial space in Victoria Island told a different story. Vacancy on older Grade-B stock crept up as tenants consolidated into newer, fibre-ready buildings — a trend we expect to continue through the rest of the year.',
      'For buyers watching from the sidelines: the gap between asking price and closing price on island properties has narrowed noticeably. Sellers are negotiating less than they were twelve months ago, which tells you something about where confidence sits right now.',
    ],
  },
  {
    id: 'post-2', slug: 'mortgage-readiness-checklist', title: 'A Realistic Mortgage Readiness Checklist',
    category: 'Buying Tips', excerpt: 'Before you talk to a lender, get these five things in order — most delays come from the same avoidable gaps.',
    image: img('photo-1554224155-6726b3ff858f'), author: 'Chidi Eze', date: '2026-04-28', readMins: 5,
    body: [
      'Most mortgage delays we see aren\'t about creditworthiness — they\'re about paperwork that should have been sorted out weeks before the application even started.',
      'First: get your last twelve months of bank statements reconciled and consistent. Lenders flag unexplained large deposits, even legitimate ones, and chasing down an explanation can add two to three weeks to underwriting.',
      'Second: confirm your employment letter matches what payroll actually reports. Discrepancies here are the single most common reason applications bounce back for "clarification."',
      'Third, fourth and fifth: a clear title search on the target property, proof of the down payment source, and — often overlooked — a realistic debt-to-income picture that includes any informal loans you\'re still servicing.',
      'None of this is exotic. It\'s just discipline applied a month earlier than most buyers think to apply it.',
    ],
  },
  {
    id: 'post-3', slug: 'off-plan-investment-risk', title: 'Off-Plan Investment: Where the Risk Actually Sits',
    category: 'Investment Advice', excerpt: 'Off-plan can outperform completed units, but the risk isn\'t where most buyers think it is.',
    image: img('photo-1560518883-ce09059eeffa'), author: 'Funmilayo Adeyemi', date: '2026-04-12', readMins: 8,
    body: [
      'Buyers usually worry about the wrong risk with off-plan property. The fear is "what if the building never gets finished" — and that\'s a real risk, but it\'s the easy one to underwrite, because developer track record and escrow structure answer it directly.',
      'The risk that actually erodes returns is completion-date drift combined with a fixed-rate payment plan. A two-year slip on a project where you\'ve paid 60% upfront quietly destroys your effective annualized return, even if the unit eventually delivers exactly as promised.',
      'The second underrated risk is exit liquidity. Off-plan units in projects with strong pre-sales velocity resell easily once titled. Units in slower-moving developments can sit for a year past completion before finding a buyer at the price you modeled.',
      'Our advice to investors: model your return assuming an 18-month delay, not the developer\'s stated date. If the deal still works on paper at that assumption, it\'s a sound one.',
    ],
  },
  {
    id: 'post-4', slug: 'renting-vs-buying-2026', title: 'Renting vs Buying in 2026: Running the Real Numbers',
    category: 'Market Insights', excerpt: 'The break-even point has moved. We modeled it against current rates so you don\'t have to guess.',
    image: img('photo-1560520653-9e0e4c89eb11'), author: 'Tunde Bakare', date: '2026-03-30', readMins: 7,
    body: [
      'The rent-vs-buy breakeven is a function of mortgage rates, expected holding period, and rent growth — and all three have shifted enough in the last eighteen months that old rules of thumb no longer hold.',
      'At current lending rates, a buyer putting down 20% on a mid-market Lagos apartment needs to hold the property for roughly six to seven years before ownership beats renting the equivalent unit, assuming moderate annual rent escalation.',
      'That holding period shrinks considerably for buyers who can put down 40% or more, since a smaller financed balance means less of the early monthly payment goes to interest rather than equity.',
      'The honest takeaway: buying is still the better long-term position for most people who plan to stay put, but the "renting is throwing money away" framing oversimplifies a decision that\'s genuinely close in the first five years.',
    ],
  },
];

export const COMPANY = {
  name: 'YES Properties',
  vision: 'To be the most trusted name in African real estate — where every transaction is transparent and every client leaves better informed than they arrived.',
  mission: 'We connect people to property with honesty, expertise and a level of service that makes a complex decision feel manageable.',
  values: [
    { title: 'Transparency', desc: 'Real numbers, real terms, no surprises at signing.' },
    { title: 'Expertise', desc: 'Agents who know the streets, not just the spreadsheets.' },
    { title: 'Integrity', desc: 'We tell clients when a deal isn\'t right for them.' },
    { title: 'Client-first', desc: 'Your timeline and budget shape the search, not our quota.' },
  ],
  stats: [
    { label: 'Properties Sold', value: '1,240+' },
    { label: 'Years in Operation', value: '12' },
    { label: 'Active Listings', value: '340+' },
    { label: 'Client Satisfaction', value: '98%' },
  ],
  offices: [
    { city: 'Lagos', address: '14 Adeola Odeku Street, Victoria Island, Lagos', phone: '+234 803 401 2287' },
    { city: 'Abuja', address: '7 Aguiyi Ironsi Street, Maitama, Abuja', phone: '+234 805 712 9043' },
  ],
  email: 'hello@yesproperties.com',
};

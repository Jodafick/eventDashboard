export const PLANS = [
  { id: 'Starter', label: 'Starter', monthlyFee: 49000, color: 'border-border bg-surface-2 text-txt-2' },
  { id: 'Pro', label: 'Pro', monthlyFee: 199000, color: 'border-warn/40 bg-warn/10 text-warn' },
  { id: 'Enterprise', label: 'Enterprise', monthlyFee: 750000, color: 'border-accent/40 bg-accent/10 text-accent' }
]

export const COUNTRIES = [
  { code: 'CI', label: 'Côte d’Ivoire', flag: '🇨🇮' },
  { code: 'SN', label: 'Sénégal', flag: '🇸🇳' },
  { code: 'NG', label: 'Nigeria', flag: '🇳🇬' },
  { code: 'GH', label: 'Ghana', flag: '🇬🇭' },
  { code: 'TG', label: 'Togo', flag: '🇹🇬' },
  { code: 'BJ', label: 'Bénin', flag: '🇧🇯' },
  { code: 'ML', label: 'Mali', flag: '🇲🇱' },
  { code: 'KE', label: 'Kenya', flag: '🇰🇪' },
  { code: 'MA', label: 'Maroc', flag: '🇲🇦' }
]

export const ORGANIZERS_SEED = [
  {
    id: 'org_prestige',
    name: 'Groupe Prestige',
    initials: 'GP',
    contactName: 'Rachel Admin',
    email: 'contact@prestige.africa',
    phone: '+225 07 11 22 33',
    city: 'Abidjan',
    country: 'CI',
    plan: 'Enterprise',
    status: 'Actif',
    industry: 'Festival tech & culture',
    description:
      'Agence d’événementiel premium, spécialisée dans les festivals tech & culture en Afrique de l’Ouest. Opère depuis 2018.',
    website: 'https://groupe-prestige.africa',
    membersCount: 8,
    monthlyFee: 750000,
    verified: true,
    createdAt: '2024-01-15T09:00:00Z',
    lastActiveAt: '2026-04-23T16:00:00Z'
  },
  {
    id: 'org_sahel',
    name: 'Sahel Live',
    initials: 'SL',
    contactName: 'Awa Bamba',
    email: 'hello@sahel-live.sn',
    phone: '+221 77 410 02 03',
    city: 'Dakar',
    country: 'SN',
    plan: 'Pro',
    status: 'Actif',
    industry: 'Musique & nightlife',
    description:
      'Producteur d’événements musicaux pan-africains : afrobeats, house, mandingue. Connu pour Dakar Sound City.',
    website: 'https://sahel-live.sn',
    membersCount: 5,
    monthlyFee: 199000,
    verified: true,
    createdAt: '2024-03-22T10:00:00Z',
    lastActiveAt: '2026-04-22T18:30:00Z'
  },
  {
    id: 'org_studio_aida',
    name: 'Studio Aïda',
    initials: 'SA',
    contactName: 'Mawusi Type',
    email: 'studio@aida.design',
    phone: '+234 802 887 11 22',
    city: 'Lagos',
    country: 'NG',
    plan: 'Pro',
    status: 'Actif',
    industry: 'Design & création',
    description:
      'Studio de design et événements créatifs. Organise expositions, sommets et workshops dans toute l’Afrique de l’Ouest.',
    website: 'https://studio-aida.design',
    membersCount: 4,
    monthlyFee: 199000,
    verified: true,
    createdAt: '2024-08-04T08:00:00Z',
    lastActiveAt: '2026-04-21T12:10:00Z'
  },
  {
    id: 'org_founders',
    name: 'Founders House',
    initials: 'FH',
    contactName: 'Jean-Philippe Yao',
    email: 'team@founders.house',
    phone: '+225 07 22 18 02',
    city: 'Abidjan',
    country: 'CI',
    plan: 'Enterprise',
    status: 'Actif',
    industry: 'Business & VC',
    description:
      'Communauté privée de fondateurs et d’investisseurs. Organise dîners exclusifs, summits et programmes mentorat.',
    website: 'https://founders.house',
    membersCount: 6,
    monthlyFee: 750000,
    verified: true,
    createdAt: '2025-02-11T09:30:00Z',
    lastActiveAt: '2026-04-23T09:50:00Z'
  },
  {
    id: 'org_taste_africa',
    name: 'Taste Africa',
    initials: 'TA',
    contactName: 'Selasi Adoma',
    email: 'hello@tasteafrica.gh',
    phone: '+233 24 880 11 22',
    city: 'Accra',
    country: 'GH',
    plan: 'Pro',
    status: 'Actif',
    industry: 'Gastronomie',
    description:
      'Réseau de chefs et producteurs ouest-africains qui orchestre festivals culinaires, tablées et résidences.',
    website: 'https://tasteafrica.gh',
    membersCount: 3,
    monthlyFee: 199000,
    verified: true,
    createdAt: '2024-09-10T11:00:00Z',
    lastActiveAt: '2026-04-20T15:00:00Z'
  },
  {
    id: 'org_afro_stage',
    name: 'Afro Stage Productions',
    initials: 'AS',
    contactName: 'Brice Eboué',
    email: 'contact@afrostage.tg',
    phone: '+228 90 33 22 11',
    city: 'Lomé',
    country: 'TG',
    plan: 'Starter',
    status: 'En attente',
    industry: 'Spectacle vivant',
    description:
      'Société de production récemment fondée. Compte lancer sa première tournée d’ici septembre 2026. Compte en attente de validation KYC.',
    website: '',
    membersCount: 2,
    monthlyFee: 49000,
    verified: false,
    createdAt: '2026-04-18T14:20:00Z',
    lastActiveAt: '2026-04-22T11:00:00Z'
  },
  {
    id: 'org_diaspora',
    name: 'Diaspora Events',
    initials: 'DE',
    contactName: 'Paul Adjovi',
    email: 'hello@diaspora-events.bj',
    phone: '+229 96 12 34 56',
    city: 'Cotonou',
    country: 'BJ',
    plan: 'Starter',
    status: 'Actif',
    industry: 'Tech meetups',
    description:
      'Petits meetups tech à destination de la diaspora et des étudiants. Communauté en croissance régulière.',
    website: 'https://diaspora-events.bj',
    membersCount: 2,
    monthlyFee: 49000,
    verified: true,
    createdAt: '2025-06-04T10:00:00Z',
    lastActiveAt: '2026-04-19T20:30:00Z'
  },
  {
    id: 'org_bamako',
    name: 'Bamako Culture',
    initials: 'BC',
    contactName: 'Awa Sangaré',
    email: 'awa@bamako-culture.ml',
    phone: '+223 76 12 90 14',
    city: 'Bamako',
    country: 'ML',
    plan: 'Pro',
    status: 'Suspendu',
    industry: 'Culture & patrimoine',
    description:
      'Compte suspendu pour défaut de paiement (3 mois). Précédemment actif sur la scène culturelle malienne. Relance prévue en mai.',
    website: 'https://bamako-culture.ml',
    membersCount: 4,
    monthlyFee: 199000,
    verified: true,
    createdAt: '2024-04-19T10:30:00Z',
    lastActiveAt: '2026-01-12T08:00:00Z'
  },
  {
    id: 'org_nairobi',
    name: 'Nairobi Talks',
    initials: 'NT',
    contactName: 'Khady Ndiaye',
    email: 'team@nairobi-talks.ke',
    phone: '+254 712 884 102',
    city: 'Nairobi',
    country: 'KE',
    plan: 'Pro',
    status: 'Actif',
    industry: 'Conférences & talks',
    description:
      'Cycle mensuel de conférences inspirantes — Tech, climat, féminisme, entrepreneuriat. 800-1200 participants par édition.',
    website: 'https://nairobi-talks.ke',
    membersCount: 6,
    monthlyFee: 199000,
    verified: true,
    createdAt: '2024-11-02T09:00:00Z',
    lastActiveAt: '2026-04-22T14:00:00Z'
  },
  {
    id: 'org_casa_vibes',
    name: 'Casablanca Vibes',
    initials: 'CV',
    contactName: 'Nora Benali',
    email: 'hello@casavibes.ma',
    phone: '+212 6 61 22 90 41',
    city: 'Casablanca',
    country: 'MA',
    plan: 'Starter',
    status: 'Actif',
    industry: 'Concerts indie',
    description:
      'Collectif indé qui fait tourner des artistes émergents marocains dans des venues intimistes. Petite communauté très engagée.',
    website: 'https://casavibes.ma',
    membersCount: 3,
    monthlyFee: 49000,
    verified: true,
    createdAt: '2025-09-30T16:00:00Z',
    lastActiveAt: '2026-04-21T22:00:00Z'
  }
]

export const ONBOARDING_REQUESTS = [
  {
    id: 'req_1',
    name: 'Lumière Productions',
    contactName: 'Théo Mensah',
    email: 'theo@lumiere-prod.ci',
    city: 'Yamoussoukro',
    country: 'CI',
    requestedPlan: 'Pro',
    submittedAt: '2026-04-22T15:30:00Z',
    note: 'Festival annuel de musique gospel — 5e édition prévue.'
  },
  {
    id: 'req_2',
    name: 'Kigali Sport Live',
    contactName: 'Issa Tahirou',
    email: 'contact@kigali-sport.rw',
    city: 'Kigali',
    country: 'RW',
    requestedPlan: 'Starter',
    submittedAt: '2026-04-21T10:10:00Z',
    note: 'Organisateur de tournois e-sport et marathons urbains.'
  },
  {
    id: 'req_3',
    name: 'Kinshasa Beats',
    contactName: 'Roxane Boulouto',
    email: 'roxane@kbeats.cd',
    city: 'Kinshasa',
    country: 'CD',
    requestedPlan: 'Pro',
    submittedAt: '2026-04-20T17:45:00Z',
    note: 'Soirées hip-hop / afro et festivals dans la capitale congolaise.'
  }
]

export const PLATFORM_SERIES = {
  organizers: [22, 23, 24, 24, 26, 27, 27, 28, 30, 31, 33, 34, 36, 37, 38, 40, 42, 43, 45, 47, 48, 50, 52, 53, 55, 57, 58, 60, 62, 64],
  mrr: [4.2, 4.4, 4.4, 4.6, 4.8, 4.9, 5.1, 5.3, 5.6, 5.7, 5.9, 6.2, 6.4, 6.7, 6.9, 7.2, 7.5, 7.8, 8.1, 8.4, 8.6, 8.9, 9.2, 9.5, 9.8, 10.1, 10.4, 10.7, 10.9, 11.2]
}

export function planLabel(id) {
  return PLANS.find(p => p.id === id)?.label || id
}
export function planTone(id) {
  return PLANS.find(p => p.id === id)?.color || 'border-border bg-surface-2 text-txt-2'
}
export function countryLabel(code) {
  return COUNTRIES.find(c => c.code === code)?.label || code
}
export function countryFlag(code) {
  return COUNTRIES.find(c => c.code === code)?.flag || ''
}

export const SALES_SERIES = [
  12, 18, 14, 22, 31, 28, 35, 40, 38, 46, 52, 58, 49, 63, 71, 68, 74, 82, 79, 95,
  102, 110, 118, 124, 132, 128, 141, 152, 149, 160
]

export const CHECKIN_SERIES = [
  2, 4, 5, 6, 9, 12, 14, 13, 18, 21, 24, 22, 28, 30, 33, 31, 37, 42, 44, 48,
  51, 55, 58, 60, 62, 65, 70, 73, 76, 80
]

export const ALERTS = [
  {
    id: 'al_1',
    tone: 'warn',
    title: 'Early Bird bientôt épuisé',
    desc: 'Il reste 88 places sur EventFlow Abidjan 2026.',
    at: 'il y a 15 min'
  },
  {
    id: 'al_2',
    tone: 'info',
    title: 'Nouveau sponsor confirmé',
    desc: 'Orange Digital Ventures rejoint le tier Platinum.',
    at: 'il y a 2 h'
  },
  {
    id: 'al_3',
    tone: 'danger',
    title: '2 paiements à relancer',
    desc: 'Commandes ORD-24806 et ORD-24791 toujours en attente.',
    at: 'ce matin'
  }
]

export const ACTIVITY = [
  { id: 'a1', who: 'Amina Koné', what: 'a acheté un pass VIP', when: 'il y a 3 min' },
  { id: 'a2', who: 'Rachel', what: 'a publié Dakar Sound City', when: 'il y a 22 min' },
  { id: 'a3', who: 'Mehdi Traoré', what: 'a acheté 2 Pass 2 jours', when: 'il y a 1 h' },
  { id: 'a4', who: 'Scanner #2', what: 'a validé 12 entrées', when: 'il y a 2 h' },
  { id: 'a5', who: 'Studio Aïda', what: 'a accepté l’invitation speaker', when: 'il y a 4 h' }
]

export const FUNNEL = [
  { step: 'Visites', value: 28420 },
  { step: 'Fiche événement', value: 12840 },
  { step: 'Choix du pass', value: 6120 },
  { step: 'Checkout', value: 2480 },
  { step: 'Payé', value: 2104 }
]

export const TRAFFIC = [
  { source: 'Direct', value: 38 },
  { source: 'Instagram', value: 24 },
  { source: 'Référents', value: 16 },
  { source: 'Recherche organique', value: 12 },
  { source: 'Newsletter', value: 10 }
]

export const STAFF = [
  {
    id: 'st_1',
    name: 'Rachel Admin',
    email: 'admin@eventflow.africa',
    role: 'Owner',
    scope: 'Tous événements',
    status: 'Actif'
  },
  {
    id: 'st_2',
    name: 'Jean-Philippe Yao',
    email: 'jp.yao@eventflow.africa',
    role: 'Admin',
    scope: 'EventFlow Abidjan 2026',
    status: 'Actif'
  },
  {
    id: 'st_3',
    name: 'Awa Bamba',
    email: 'awa.b@eventflow.africa',
    role: 'Editor',
    scope: 'Contenu & communication',
    status: 'Actif'
  },
  {
    id: 'st_4',
    name: 'Kofi Agyeman',
    email: 'kofi.a@eventflow.africa',
    role: 'Scanner',
    scope: 'Accra Taste Fest',
    status: 'Invité'
  },
  {
    id: 'st_5',
    name: 'Lina Hachim',
    email: 'lina.h@eventflow.africa',
    role: 'Viewer',
    scope: 'Reporting',
    status: 'Suspendu'
  }
]

export const SPONSORS = [
  {
    id: 'sp_1',
    name: 'Orange Digital Ventures',
    contact: 'partners@odv.africa',
    tier: 'Platinum',
    value: 32000000,
    status: 'Signé'
  },
  {
    id: 'sp_2',
    name: 'MTN MoMo',
    contact: 'events@mtn.africa',
    tier: 'Gold',
    value: 18000000,
    status: 'Signé'
  },
  {
    id: 'sp_3',
    name: 'Société Générale',
    contact: 'sponsoring@socgen.africa',
    tier: 'Gold',
    value: 15000000,
    status: 'En négociation'
  },
  {
    id: 'sp_4',
    name: 'RFI',
    contact: 'media@rfi.fr',
    tier: 'Média',
    value: 0,
    status: 'Signé'
  },
  {
    id: 'sp_5',
    name: 'Wave',
    contact: 'brand@wave.com',
    tier: 'Silver',
    value: 8500000,
    status: 'En négociation'
  }
]

export const CONTENT = [
  {
    id: 'ct_1',
    type: 'Article',
    title: 'Les coulisses de la sélection speakers',
    author: 'Awa Bamba',
    updatedAt: '2026-04-12T10:00:00Z',
    status: 'Publié'
  },
  {
    id: 'ct_2',
    type: 'Page',
    title: 'FAQ Billetterie',
    author: 'Rachel',
    updatedAt: '2026-04-18T14:20:00Z',
    status: 'Publié'
  },
  {
    id: 'ct_3',
    type: 'Média',
    title: 'Affiche officielle J1',
    author: 'Studio Aïda',
    updatedAt: '2026-04-20T09:05:00Z',
    status: 'En revue'
  },
  {
    id: 'ct_4',
    type: 'Article',
    title: 'Partenariat Orange · communiqué',
    author: 'Awa Bamba',
    updatedAt: '2026-04-21T16:40:00Z',
    status: 'Brouillon'
  },
  {
    id: 'ct_5',
    type: 'Page',
    title: 'Règlement intérieur',
    author: 'Rachel',
    updatedAt: '2026-03-30T11:00:00Z',
    status: 'Publié'
  }
]

export const KPIS = {
  visitors: 28420,
  sessions: 41680,
  conversion: 3.4,
  avgBasket: 58200
}

export const SCANNERS = [
  { id: 'sc_1', name: 'Scanner #1 — Entrée principale', op: 'Awa Bamba', state: 'Actif', scans: 312 },
  { id: 'sc_2', name: 'Scanner #2 — VIP', op: 'Kofi Agyeman', state: 'Actif', scans: 86 },
  { id: 'sc_3', name: 'Scanner #3 — Backstage', op: '—', state: 'Suspendu', scans: 0 },
  { id: 'sc_4', name: 'Scanner #4 — Médias', op: 'Lina Hachim', state: 'Actif', scans: 41 }
]

export const RECENT_SCANS = [
  { id: 'rs_1', code: 'EF-9234', name: 'Moussa Diarra', pass: 'Standard', at: 'il y a 1 min', ok: true },
  { id: 'rs_2', code: 'EF-9233', name: 'Issa Tahirou', pass: 'Standard', at: 'il y a 2 min', ok: true },
  { id: 'rs_3', code: 'EF-9232', name: 'Ekow Ofori', pass: 'Jour 1', at: 'il y a 4 min', ok: true },
  { id: 'rs_4', code: 'EF-9XXX', name: 'Inconnu', pass: '—', at: 'il y a 5 min', ok: false },
  { id: 'rs_5', code: 'EF-9229', name: 'Yves Anouma', pass: 'Sur invitation', at: 'il y a 7 min', ok: true },
  { id: 'rs_6', code: 'EF-9227', name: 'Omar Diop', pass: 'Pass 2 jours', at: 'il y a 9 min', ok: true },
  { id: 'rs_7', code: 'EF-9226', name: 'Abena Mensah', pass: 'Jour 1', at: 'il y a 11 min', ok: true },
  { id: 'rs_8', code: 'EF-9225', name: 'Pass déjà scanné', pass: '—', at: 'il y a 14 min', ok: false }
]

export const TOP_PASSES = [
  { name: 'Standard · EventFlow Abidjan', sold: 842, revenue: 63150000, share: 41 },
  { name: 'Pass 2 jours · Dakar Sound', sold: 3120, revenue: 56160000, share: 36 },
  { name: 'Jour 1 · Accra Taste', sold: 1422, revenue: 31284000, share: 14 },
  { name: 'VIP · EventFlow Abidjan', sold: 86, revenue: 15480000, share: 9 }
]

export const CITY_SPLIT = [
  { city: 'Abidjan', value: 1420, share: 42 },
  { city: 'Dakar', value: 980, share: 28 },
  { city: 'Accra', value: 510, share: 15 },
  { city: 'Lagos', value: 280, share: 8 },
  { city: 'Autres', value: 220, share: 7 }
]

export const INSIGHTS = [
  {
    id: 'in_1',
    icon: 'pulse',
    title: 'Pic des ventes le mardi 18h',
    desc:
      'Tu pourrais lancer une campagne email à cette heure pour amplifier le rebond observé chaque mardi.'
  },
  {
    id: 'in_2',
    icon: 'sponsors',
    title: 'Carré VIP : sold-out probable',
    desc:
      'Au rythme actuel, le Carré VIP de Dakar Sound sera épuisé sous 9 jours. Pense à ouvrir une liste d’attente.'
  },
  {
    id: 'in_3',
    icon: 'mail',
    title: 'Newsletter : 24% d’ouverture',
    desc:
      'Au-dessus de la moyenne des 3 derniers mois (19%). Le sujet « Speakers confirmés » a le mieux performé.'
  }
]

export function formatXOF(amount) {
  if (amount == null) return '—'
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(amount) + ' XOF'
}

export function formatNumber(n) {
  if (n == null) return '—'
  return new Intl.NumberFormat('fr-FR').format(n)
}

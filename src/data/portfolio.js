export const LINKS = {
  email: 'arielreza111@gmail.com',
  phone: '+62 822-1094-5139',
  phoneLocal: '082210945139',
  phoneLocalFormatted: '0822-1094-5139',
  phoneHref: 'tel:+6282210945139',
  whatsapp:
    'https://wa.me/6282210945139?text=Hi%20Reza%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!',
  github: 'https://github.com/arielreza',
  linkedin: 'https://linkedin.com/in/arielrezaa',
  soundcloud: 'https://soundcloud.com/wakeupril',
  featuredMix: 'https://soundcloud.com/wakeupril/ngalam-adem-mix-ini-kanyab',
  instagram: 'https://www.instagram.com/arielreza',
  instagramDazed: 'https://www.instagram.com/get__dazed/',
  instagramNyaris: 'https://www.instagram.com/nyaris.popup/',
  cvPath: '/cv/Muhammad-Mahdi-Arielreza-Hafiz-CV-2026.pdf',
  cvFilename: 'Muhammad-Mahdi-Arielreza-Hafiz-CV-2026.pdf',
}

export const SOCIAL_TILES = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@arielreza',
    href: 'https://www.instagram.com/arielreza',
    hoverBg:
      'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@arielreza',
    href: 'https://github.com/arielreza',
    hoverBg: '#1F2328',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Muhammad Mahdi Arielreza',
    href: 'https://linkedin.com/in/arielrezaa',
    hoverBg: '#0A66C2',
  },
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    handle: 'ZA',
    href: 'https://soundcloud.com/wakeupril',
    hoverBg: '#FF5500',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '0822-1094-5139',
    href: 'https://wa.me/6282210945139?text=Hi%20Reza%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!',
    hoverBg: '#25D366',
  },
]

export const ROLES = {
  engineer: {
    id: 'engineer',
    buttonLabel: '01. ENGINEER',
    caption: 'SYSTEMS // VUE • LARAVEL • SUPABASE',
  },
  selector: {
    id: 'selector',
    buttonLabel: '02. SELECTOR',
    caption: 'OPEN FORMAT // R&B • HIP-HOP • HOUSE • BAILE',
  },
}

export const HERO_PERSONA_STATS = [
  {
    id: 'engineer',
    tabLabel: '01. ENGINEER STATS',
    metrics: [
      {
        id: 'systems',
        value: 10,
        suffix: '+',
        label: 'WEB & CLIENT SYSTEMS SHIPPED',
        subcaption: 'Bale Banjar, PopUpPOS, Locatide & more',
      },
      {
        id: 'years',
        value: 3,
        suffix: '+',
        label: 'YEARS IN FULL-STACK DEV',
        subcaption: 'Vue, Laravel, Supabase & T-SQL',
      },
      {
        id: 'commits',
        value: 213,
        suffix: '+',
        label: 'GITHUB COMMITS (LAST 12M)',
        subcaption: 'Active shipping & open-source',
      },
    ],
  },
  {
    id: 'selector',
    tabLabel: '02. SELECTOR STATS',
    metrics: [
      {
        id: 'venues',
        value: 12,
        suffix: '+',
        label: 'VENUES & STAGES PLAYED',
        subcaption: 'FYNE JAKARTA, Hi-5 Lounge, Ghetto, BRRJA, Urban Starlet, Campus Fun Run, & more',
      },
      {
        id: 'editions',
        value: 8,
        suffix: '+',
        label: 'POP-UP & CLUB EDITIONS RUN',
        subcaption: 'Nyaris Pop-Up Vol. 1–5, Tiam Grooves, DAZED',
      },
      {
        id: 'genres',
        value: 8,
        suffix: '+',
        label: 'OPEN-FORMAT CRATE GENRES',
        subcaption: 'R&B, UKG, House, Baile Funk, Hip-Hop, & more',
      },
    ],
  },
]

export const HERO_MEDIA = {
  portrait: {
    src: '/images/portrait.jpg',
    alt: 'High-contrast monochrome portrait of Muhammad Mahdi Arielreza Hafiz',
    fallbackCode: 'ZA // 01',
    fallbackLabel: 'PORTRAIT',
  },
  deckCover: {
    src: '/images/vinyl-kaytra.jpg',
    alt: 'ZA mix cover',
    fallbackCode: 'ZA',
    fallbackLabel: 'MIX',
  },
}

export const EXPERIENCES = [
  {
    id: 'net-werk',
    index: '01',
    title: 'Frontend Developer Intern — The Net-Werk',
    meta: 'PT Digital Netwerk Venture Indonesia • Aug 2026 – Present • Malang',
    badge: 'CURRENT INTERNSHIP',
    badgeVariant: 'primary',
    defaultOpen: true,
    summaryParts: [
      { text: 'Building, testing (UAT), and documenting real client web apps from scratch—ranging from ' },
      { text: 'Bale Banjar', strong: true },
      { text: ' (village management with OttoPay QRIS/VA) and ' },
      { text: 'Locatide Festival', strong: true },
      { text: ' ticketing to ' },
      { text: 'Gudang Vaksin', strong: true },
      { text: ', ' },
      { text: 'Pondok Devana', strong: true },
      { text: ', ' },
      { text: 'Cling Wash', strong: true },
      { text: ', ' },
      { text: 'Akasia Kredit', strong: true },
      { text: ', and ' },
      { text: 'UCOMM', strong: true },
      { text: '.' },
    ],
  },
  {
    id: 'nyaris-popup',
    index: '02',
    title: 'Founder, Event Organizer & Performer — Nyaris Pop-Up',
    handle: {
      label: '@nyaris.popup',
      href: 'https://www.instagram.com/nyaris.popup/',
    },
    meta: 'Dec 2025 – Present',
    badge: '5 EDITIONS',
    badgeVariant: 'stone',
    defaultOpen: false,
    summaryParts: [
      {
        text: 'Started and ran 5 editions of an independent creative pop-up market in Malang—handling tenant curation, running centralized POS ops, and hopping on the decks to keep the energy up and help partner venues grow.',
      },
    ],
  },
  {
    id: 'dazed-bukan',
    index: '03',
    title: 'DJ & Performer — DAZED',
    handle: {
      label: '@get__dazed',
      href: 'https://www.instagram.com/get__dazed/',
    },
    titleSuffix: ' & bukancollective',
    meta: 'DAZED (Nov 2026 – Present) • bukancollective (Nov 2025 – Present)',
    badge: 'DJ & PERFORMER',
    badgeVariant: 'vermilion-soft',
    defaultOpen: false,
    summaryParts: [
      {
        text: 'Spinning open-format sets that blend R&B, Hip-Hop, EDM, House, and Baile Funk across late-night club sessions, pop-up markets, and local music activations in Malang.',
      },
    ],
  },
]

export const FEATURED_PROJECT = {
  id: 'popuppos',
  code: 'PROJECT 01',
  featured: true,
  highlighted: true,
  badge: 'FEATURED BUILD',
  subtitle: '3-PARTY SETTLEMENT POS',
  title: 'PopUpPOS — Multi-Tenant Market POS',
  repoUrl: 'https://github.com/arielreza/nyaris-popup',
  description:
    "Built this because running a multi-tenant pop-up market needed cleaner accounting. It's a full-stack POS that handles sequential receipts, QRIS/Cash end-of-day reconciliation, automated 3-way profit splits, and instant jsPDF reports.",
  tags: ['Vue.js', 'Supabase Realtime', 'PostgreSQL RLS', 'jsPDF', 'Tailwind CSS'],
  image: {
    src: '/images/popuppos-preview.png',
    alt: 'PopUpPOS dashboard preview',
    fallbackCode: 'POS // 01',
    fallbackLabel: 'MULTI-TENANT SETTLEMENT ENGINE',
  },
}

export const PROJECTS = [
  {
    id: 'locatide-festival',
    code: 'PROJECT 02',
    highlighted: true,
    period: 'Aug 2026 – Present',
    eyebrow: 'FULL-STACK & QA • EVENT TICKETING • THE NET-WERK',
    roleBadge: 'FULL-STACK + QA',
    title: 'Locatide Festival',
    liveUrl: 'https://locatidefestival.com/',
    description:
      'Built end-to-end frontend and backend features for the Locatide Festival ticketing and event platform, including ticket selection/checkout flows, API integration, and QA/UAT testing.',
    tags: ['Vue.js', 'Laravel', 'REST API', 'QA & UAT'],
  },
  {
    id: 'senandika',
    code: 'PROJECT 03',
    highlighted: true,
    period: 'Apr – Jun 2026',
    eyebrow: 'FULL-STACK & UI/UX • DECISION SUPPORT SYSTEM',
    roleBadge: 'FULL-STACK + UI/UX',
    title: 'Senandika — Student Mental Health Priority System',
    repoUrl: 'https://github.com/Hadhuuu/Senandika',
    description:
      'Built a web-based student decision support system using the Certainty Factor (CF) method—covering UI/UX design and flow, frontend views, and backend calculation/data logic.',
    tags: ['Full-Stack', 'UI/UX', 'Certainty Factor', 'Web App'],
  },
  {
    id: 'bale-banjar',
    code: 'PROJECT 04',
    highlighted: true,
    period: 'Aug 2026 – Present',
    eyebrow: 'FULL-STACK & QA • CIVIC & PAYMENT SYSTEM • THE NET-WERK',
    roleBadge: 'FULL-STACK + QA',
    title: 'Bale Banjar',
    liveUrl: 'https://balebanjar.com/landing',
    description:
      'Developed full-stack frontend and backend modules for a community and village administration platform featuring digital payment flows (OttoPay QRIS & Virtual Account) and QA verification.',
    tags: ['Vue.js', 'Laravel', 'OttoPay QRIS/VA', 'QA & UAT'],
  },
  {
    id: 'kartidaya-se',
    code: 'PROJECT 05',
    highlighted: false,
    period: 'Aug 2026 – Present',
    eyebrow: 'FULL-STACK & QA • TRAINING & REPORTING SYSTEM • THE NET-WERK',
    roleBadge: 'FULL-STACK + QA',
    title: 'Kartidaya SE',
    liveUrl: 'https://se.kartidaya.org/',
    description:
      'Developed and refactored full-stack frontend and backend modules for a church training management platform supporting meeting reports, commitment tracking, access control, and QA testing.',
    tags: ['Vue.js', 'Laravel', 'REST API', 'QA Testing'],
  },
  {
    id: 'gudang-vaksin',
    code: 'PROJECT 06',
    highlighted: false,
    period: 'Aug 2026 – Present',
    eyebrow: 'FULL-STACK & QA • VACCINE E-COMMERCE & REDEEM • THE NET-WERK',
    roleBadge: 'FULL-STACK + QA',
    title: 'Gudang Vaksin',
    liveUrl: 'https://gudangvaksin.the-netwerk.com/',
    description:
      'Built full-stack frontend and backend features for a vaccine e-commerce platform connected with partner hospitals and clinics—covering online vaccine purchase, hospital/clinic selection at payment, code redemption flows, and QA testing.',
    tags: ['Vue.js', 'Laravel', 'REST API', 'QA Testing'],
  },
  {
    id: 'akasia-kredit',
    code: 'PROJECT 07',
    highlighted: false,
    period: 'Aug 2026 – Present',
    eyebrow: 'QA TESTER & MANUAL BOOK • MOBILE AO & CMS • THE NET-WERK',
    roleBadge: 'QA & MANUAL BOOK',
    title: 'Akasia Kredit',
    description:
      'Executed QA testing across core workflows on the Account Officer (AO) mobile application and CMS dashboard, documented test findings, and authored user manual book guides.',
    tags: ['QA Testing', 'Mobile AO App', 'CMS Dashboard', 'Manual Book'],
  },
  {
    id: 'sie-acara',
    code: 'PROJECT 08',
    highlighted: false,
    period: 'Oct – Dec 2025',
    eyebrow: 'FULL-STACK • EVENT & QR ATTENDANCE SYSTEM',
    roleBadge: 'FULL-STACK',
    title: 'SIE.ACARA — Event Attendance System',
    repoUrl: 'https://github.com/arielreza/absensi_acara',
    description:
      'Developed a full-stack event management and QR-code attendance tracking web application across both frontend interfaces and backend logic.',
    tags: ['Full-Stack', 'QR Attendance', 'Event System', 'Web App'],
  },
  {
    id: 'toeicly',
    code: 'PROJECT 09',
    highlighted: false,
    period: 'May – Jun 2025',
    eyebrow: 'FRONTEND • STUDENT DASHBOARD',
    roleBadge: 'FRONTEND',
    title: 'TOEICLY — TOEIC Registration System',
    repoUrl: 'https://github.com/SuryaRf/TOEICLY',
    description:
      'Focused on frontend development for the TOEIC student dashboard web project, building responsive layouts and interactive learning/progress views.',
    tags: ['Frontend', 'UI Components', 'Responsive Web'],
  },
  {
    id: 'prestify',
    code: 'PROJECT 10',
    highlighted: false,
    period: 'Nov – Dec 2024',
    eyebrow: 'FRONTEND • WEB INTERFACE',
    roleBadge: 'FRONTEND',
    title: 'PRESTIFY — Student Achievement Recording System',
    repoUrl: 'https://github.com/Lavina-23/Prestify',
    description:
      'Focused on frontend implementation, structured UI components, and responsive layout polish across the web application.',
    tags: ['Frontend', 'UI / Layout', 'Web App'],
  },
  {
    id: 'agrispace',
    code: 'PROJECT 11',
    highlighted: false,
    period: 'May – Jun 2024',
    eyebrow: 'UI/UX • INTERFACE & USER FLOW DESIGN',
    roleBadge: 'UI/UX',
    title: 'AgriSpace — Vertical Farming Application',
    description:
      'Focused on UI/UX design—structuring user flows, wireframes/prototypes, and clean visual hierarchy tailored to agricultural digital workflows.',
    tags: ['UI/UX Design', 'User Flows', 'Prototyping'],
  },
]

export const FAVORITE_ALBUMS = [
  {
    id: 'songs-about-jane',
    title: 'Maroon 5',
    subtitle: 'Songs About Jane',
    year: '2002',
    image: '/images/songs_about_jane.jpg',
    initials: 'SJ',
    note: 'Sunday Morning and This Love raised my ear for tight pocket grooves and pop hooks.',
    previewUrl: 'https://open.spotify.com/search/Maroon%205%20Songs%20About%20Jane',
    initialPlaying: false,
  },
  {
    id: 'abbey-road',
    title: 'The Beatles',
    subtitle: 'Abbey Road',
    year: '1969',
    image: '/images/abbey_road.jpg',
    initials: 'AR',
    note: 'The B-side medley is still one of the cleanest seamless transitions ever put on wax.',
    previewUrl: 'https://open.spotify.com/search/The%20Beatles%20Abbey%20Road',
    initialPlaying: false,
  },
  {
    id: 'mbdtf',
    title: 'Kanye West',
    subtitle: 'My Beautiful Dark Twisted Fantasy',
    year: '2010',
    image: '/images/kanye.jpg',
    initials: 'KW',
    note: 'Maximalist drum programming, vocal chops, and stadium-sized transitions that still inspire my sets.',
    previewUrl: 'https://open.spotify.com/search/Kanye%20West%20My%20Beautiful%20Dark%20Twisted%20Fantasy',
    initialPlaying: true,
  },
  {
    id: 'agterplaas',
    title: 'The Adams',
    subtitle: 'Agterplaas',
    year: '2019',
    image: '/images/adams.jpg',
    initials: 'TA',
    note: 'Jakarta indie nostalgia at its finest—effortless harmonies for late-night Malang drives.',
    previewUrl: 'https://open.spotify.com/search/The%20Adams%20Agterplaas',
    initialPlaying: false,
  },
]

// 5 rows x 16 columns = 80 contribution blocks
const HEATMAP_LEVELS = [
  0, 1, 2, 3, 0, 2, 1, 3, 2, 1, 3, 2, 0, 1, 2, 3,
  1, 2, 3, 1, 0, 2, 3, 1, 2, 3, 1, 2, 3, 0, 2, 1,
  2, 0, 3, 2, 1, 3, 2, 1, 0, 3, 2, 1, 3, 2, 1, 3,
  1, 3, 2, 0, 3, 1, 2, 3, 1, 2, 3, 0, 2, 3, 1, 2,
  0, 1, 2, 1, 2, 3, 1, 0, 2, 1, 2, 3, 1, 2, 0, 1,
]

export const HEATMAP_BLOCKS = HEATMAP_LEVELS.map((level, index) => ({
  id: index + 1,
  level,
  commits: level === 0 ? 0 : level * 4 + (index % 3),
}))

export const SKILL_CATEGORIES = [
  {
    id: 'frontend-ui',
    label: 'Frontend & UI',
    code: '01',
    items: [
      { id: 'vue', name: 'Vue.js', brandColor: '#42B883', glowColor: 'rgba(66, 184, 131, 0.28)' },
      { id: 'react', name: 'React', icon: 'react', brandColor: '#61DAFB', glowColor: 'rgba(97, 218, 251, 0.28)' },
      { id: 'vuetify', name: 'Vuetify', brandColor: '#1867C0', glowColor: 'rgba(24, 103, 192, 0.26)' },
      { id: 'tailwind', name: 'Tailwind CSS', brandColor: '#06B6D4', glowColor: 'rgba(6, 182, 212, 0.28)' },
      { id: 'javascript', name: 'JavaScript (ES6+)', brandColor: '#D97706', glowColor: 'rgba(247, 223, 30, 0.34)' },
      { id: 'html-css', name: 'HTML5 / CSS3', brandColor: '#E34F26', glowColor: 'rgba(227, 79, 38, 0.28)' },
      { id: 'flutter', name: 'Flutter', icon: 'flutter', brandColor: '#02569B', brandColorDark: '#54C5F8', glowColor: 'rgba(2, 86, 155, 0.28)', glowColorDark: 'rgba(84, 197, 248, 0.28)' },
      { id: 'dart', name: 'Dart', icon: 'dart', brandColor: '#0175C2', brandColorDark: '#40C4FF', glowColor: 'rgba(1, 117, 194, 0.28)', glowColorDark: 'rgba(64, 196, 255, 0.28)' },
      { id: 'figma', name: 'Figma', brandColor: '#F24E1E', glowColor: 'rgba(242, 78, 30, 0.28)' },
    ],
  },
  {
    id: 'backend-data',
    label: 'Backend & Data',
    code: '02',
    items: [
      { id: 'laravel', name: 'Laravel', brandColor: '#FF2D20', glowColor: 'rgba(255, 45, 32, 0.28)' },
      { id: 'php', name: 'PHP', brandColor: '#777BB4', glowColor: 'rgba(119, 123, 180, 0.28)' },
      { id: 'supabase', name: 'Supabase', brandColor: '#3ECF8E', glowColor: 'rgba(62, 207, 142, 0.28)' },
      { id: 'postgresql', name: 'PostgreSQL', brandColor: '#4169E1', glowColor: 'rgba(65, 105, 225, 0.28)' },
      { id: 'mysql', name: 'MySQL', icon: 'mysql', brandColor: '#4479A1', glowColor: 'rgba(68, 121, 161, 0.28)' },
      { id: 'sql-tsql', name: 'SQL / T-SQL', brandColor: '#CC2927', glowColor: 'rgba(204, 41, 39, 0.26)' },
      { id: 'python', name: 'Python', brandColor: '#3776AB', glowColor: 'rgba(55, 118, 171, 0.28)' },
      { id: 'spark', name: 'Apache Spark', brandColor: '#E25A1C', glowColor: 'rgba(226, 90, 28, 0.28)' },
    ],
  },
  {
    id: 'dj-event-ops',
    label: 'DJ & Event Ops',
    code: '03',
    items: [
      { id: 'rekordbox', name: 'Rekordbox', brandColor: '#0072CE', glowColor: 'rgba(0, 114, 206, 0.28)' },
      { id: 'serato', name: 'Serato DJ Pro', brandColor: '#0284C7', glowColor: 'rgba(2, 132, 199, 0.28)' },
      { id: 'pioneer-cdj', name: 'Pioneer CDJ / XDJ', brandColor: '#E63900', glowColor: 'rgba(230, 57, 0, 0.28)' },
      {
        id: 'capcut',
        name: 'CapCut',
        brandColor: '#0D0D0D',
        brandColorDark: '#F5F3EE',
        glowColor: 'rgba(13, 13, 13, 0.22)',
        glowColorDark: 'rgba(245, 243, 238, 0.22)',
      },
    ],
  },
]

export const CERTIFICATIONS = [
  {
    id: 'hackerrank-css',
    title: 'CSS (Basic)',
    issuer: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/d85d85198a80',
  },
  {
    id: 'hackerrank-js',
    title: 'JavaScript (Basic)',
    issuer: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/087dc62bd178',
  },
  {
    id: 'revou-dm',
    title: 'Digital Marketing Mini Course',
    issuer: 'RevoU',
    url: 'https://drive.google.com/file/d/1crMt_1pydQHoCw88MRehEPJCtf3cGYK9/view?usp=sharing',
  },
]

export const DOCK_SECTIONS = [
  { id: 'work', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'b-side', label: 'The B-Side' },
  { id: 'credentials', label: 'Toolkit' },
]

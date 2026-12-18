// src/data/projects.js
// Single source of truth for PHYNEX brand details, products/projects, Play Store apps, patent, and tech stack.
// Update any remaining [PLACEHOLDER] values before production if desired.

export const brandInfo = {
  name: 'PHYNEX',
  tagline: 'Building mobile apps, web platforms, and privacy-first AI products.',
  description:
    'PHYNEX is a personal tech brand founded by Prem M, focused on shipping practical Android applications, real-time web platforms, media creation tools, and privacy-first AI products.',
  domain: 'https://phynex.in',
  founderName: 'Prem M',
  founderRoute: '/about-me',
  links: {
    email: 'phynex.tech@gmail.com',
    linkedin: 'https://www.linkedin.com/in/prem-05m/',
    github: '[GITHUB_URL]',
    playStoreDeveloper: 'https://play.google.com/store/apps/developer?id=Phynex',
  },
};

export const capabilities = [
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    subtitle: 'Android · Kotlin · Java · Flutter',
    description:
      'Production Android applications published on Google Play Store with offline-friendly media playback, lyrics synchronization, file transfer, and clean UI.',
    highlights: ['Google Play Publishing', 'Lyrics-Synced Audio', 'Native & Cross-Platform'],
  },
  {
    id: 'web-platforms',
    title: 'Web Platforms',
    subtitle: 'React.js · Node.js · WebSockets · MongoDB',
    description:
      'Responsive, real-time full-stack web applications featuring REST APIs, persistent device sync, booking & e-commerce flows, and browser-based media tools.',
    highlights: ['Real-Time WebSockets', 'Media & LRC Studio', 'Booking & Commerce'],
  },
  {
    id: 'ai-projects',
    title: 'AI Projects',
    subtitle: 'Privacy-First AI · Voice · Vision · ML',
    description:
      'High-speed AI experiences built around user privacy, combining conversational interfaces, voice interaction, image-to-text, and data analytics.',
    highlights: ['Zero Data Training', 'Voice & Vision Input', 'Applied ML Workflows'],
  },
];

// All apps published under the Phynex Google Play Developer profile:
// https://play.google.com/store/apps/developer?id=Phynex
export const playStoreApps = [
  {
    id: 'moon-ai-app',
    name: 'Moon AI',
    category: 'AI Assistant',
    url: 'https://play.google.com/store/apps/details?id=com.moonai.app&pcampaignid=web_share',
  },
  {
    id: 'target-file-transfer',
    name: 'Target - File Transfer',
    category: 'Utility · File Sharing',
    url: 'https://play.google.com/store/apps/details?id=com.devotional.phynex',
  },
  {
    id: 'arya-vysya-pooja-vidhanam',
    name: 'Arya Vysya Pooja Vidhanam',
    category: 'Devotional Audio',
    url: 'https://play.google.com/store/apps/details?id=com.Phynex.pooja',
  },
  {
    id: 'vel-muruga',
    name: 'Vel Muruga',
    category: 'Devotional Audio',
    url: 'https://play.google.com/store/apps/details?id=com.phynex.velmaral',
  },
  {
    id: 'abirami-anthathi',
    name: 'Abirami Anthathi',
    category: 'Devotional Audio',
    url: 'https://play.google.com/store/apps/details?id=com.phynex.raja',
  },
  {
    id: 'soundarya-lahari',
    name: 'Soundarya Lahari with Lyrics',
    category: 'Devotional Audio',
    url: 'https://play.google.com/store/apps/details?id=com.phynex.soundaryalahari',
  },
  {
    id: 'jai-shree-ram-community',
    name: 'Jai Shree Ram Comunity',
    category: 'Devotional Community',
    url: 'https://play.google.com/store/apps/details?id=com.Phynex.ashtothram',
  },
];

export const projects = [
  {
    id: 'nextlink',
    name: 'NextLink',
    category: 'Web & Mobile Platform',
    status: 'Featured · Flagship',
    date: 'April 2026',
    featured: true,
    shortDescription:
      'Cross-device communication platform enabling real-time connectivity between mobile and desktop with WebSocket sync and secure REST APIs.',
    description:
      'A cross-device communication platform by PHYNEX enabling real-time connectivity between mobile and desktop. Implements WebSocket-based communication for instant data synchronization, REST APIs for device management and authentication, and MongoDB for reliable storage.',
    highlights: [
      'Real-time mobile-to-desktop connectivity via WebSockets',
      'REST APIs for device pairing, management, and auth',
      'MongoDB-backed secure persistence and fast sync',
    ],
    tech: ['React.js', 'Node.js', 'Android', 'WebSocket', 'MongoDB'],
    mockupType: 'desktop-mobile',
    mockupMeta: {
      badge: 'Live Sync · WebSocket',
      title: 'Desktop ↔ Android Bridge',
      url: 'nextlink.phynex.in',
      lines: [
        'Device paired over encrypted channel',
        'REST session & auth verified',
        'Instant clipboard & file handoff',
      ],
    },
    links: {
      live: '[NEXTLINK_LIVE_URL]',
      github: '[GITHUB_URL]',
    },
  },
  {
    id: 'devotional-music-apps',
    name: 'Devotional Music Apps',
    category: 'Android · Google Play',
    status: 'Published on Play Store',
    date: 'Google Play Store',
    featured: true,
    shortDescription:
      'Devotional Android apps on Google Play featuring a lyrics-synced audio player where tapping any lyric line jumps directly to that timestamp.',
    description:
      'Published devotional music and chant applications on Google Play Store — including Arya Vysya Pooja Vidhanam, Vel Muruga, Abirami Anthathi, Soundarya Lahari with Lyrics, and Jai Shree Ram Comunity. Engineered around a custom lyrics-synchronized audio player so listeners can tap any verse or lyric line to seek immediately.',
    appsList: [
      {
        name: 'Arya Vysya Pooja Vidhanam',
        url: 'https://play.google.com/store/apps/details?id=com.Phynex.pooja',
      },
      {
        name: 'Vel Muruga',
        url: 'https://play.google.com/store/apps/details?id=com.phynex.velmaral',
      },
      {
        name: 'Abirami Anthathi',
        url: 'https://play.google.com/store/apps/details?id=com.phynex.raja',
      },
      {
        name: 'Soundarya Lahari with Lyrics',
        url: 'https://play.google.com/store/apps/details?id=com.phynex.soundaryalahari',
      },
      {
        name: 'Jai Shree Ram Comunity',
        url: 'https://play.google.com/store/apps/details?id=com.Phynex.ashtothram',
      },
    ],
    highlights: [
      'Lyrics-synced audio player with tap-to-seek timestamp jumping',
      'Published on Google Play under the Phynex developer account',
      'Clean, distraction-free devotional listening experience',
    ],
    tech: ['Kotlin', 'Java', 'Android Studio', 'MediaPlayer'],
    mockupType: 'mobile-player',
    mockupMeta: {
      badge: 'Google Play · Phynex',
      title: 'Lyrics-Synced Audio Player',
      lines: [
        '01:12  Tap any lyric line to seek',
        '01:28  Synchronized verse highlight',
        '01:45  Smooth offline-ready playback',
      ],
    },
    links: {
      playStore: 'https://play.google.com/store/apps/developer?id=Phynex',
    },
  },
  {
    id: 'moon-ai',
    name: 'Moon AI',
    category: 'AI Platform · Web & Android',
    status: 'Privacy-First AI',
    date: 'Live · Web & Play Store',
    featured: true,
    shortDescription:
      'Privacy-first AI platform offering unlimited chats, voice interaction, and image-to-text with an architecture designed not to learn from user data.',
    description:
      'A high-speed, privacy-first AI platform available on web and Google Play supporting unlimited chats, voice interaction, and image-to-text understanding. Built with an architecture that prevents training or learning from user conversations and inputs.',
    highlights: [
      'Unlimited conversational chats with voice & image-to-text',
      'Architecture designed not to learn from user data',
      'Available on web (moonai.phynex.in) and Android',
    ],
    tech: ['React.js', 'Node.js', 'Android', 'Voice AI', 'Image-to-Text'],
    mockupType: 'ai-chat',
    mockupMeta: {
      badge: 'Zero Data Retention',
      title: 'Moon AI Workspace',
      url: 'moonai.phynex.in',
      lines: [
        'Voice prompt & image-to-text ready',
        'Private session · No model training',
        'Low-latency streaming responses',
      ],
    },
    links: {
      live: 'https://moonai.phynex.in/',
      playStore: 'https://play.google.com/store/apps/details?id=com.moonai.app&pcampaignid=web_share',
    },
  },
  {
    id: 'phynex-studio',
    name: 'Phynex Studio',
    category: 'Web Media Suite',
    status: 'Live Web App',
    date: 'Media & Audio Tools',
    featured: true,
    shortDescription:
      'All-in-one browser media suite for creating synchronized .lrc lyric files, editing audio tracks, and handling media production workflows.',
    description:
      'Phynex Studio is a dedicated web platform built for media-related workflows — enabling creators to author timestamped .lrc synchronized lyrics, trim and edit audio tracks, and prepare audio/lyric assets directly in the browser.',
    highlights: [
      'Interactive .lrc synchronized lyrics timing and export',
      'Browser-based audio editing and track preparation tools',
      'Built to power media workflows for devotional & audio apps',
    ],
    tech: ['React.js', 'Web Audio API', 'JavaScript', 'LRC Sync'],
    mockupType: 'studio',
    mockupMeta: {
      badge: 'Web Media Studio',
      title: 'Phynex Studio · LRC & Audio Editor',
      url: 'studio.phynex.in',
      lines: [
        'Sync timestamps & export .lrc files',
        'Trim, inspect & edit audio waveforms',
        'Fast browser-based media workflow',
      ],
    },
    links: {
      live: 'https://studio.phynex.in/',
    },
  },
  {
    id: 'krishna-crackers',
    name: 'Krishna Crackers',
    category: 'Booking & E-Commerce Web App',
    status: 'Live Website',
    date: 'Crackers Booking Platform',
    featured: false,
    shortDescription:
      'Online crackers booking website featuring categorized fireworks listings, quick quantity selection, and streamlined customer order booking.',
    description:
      'A dedicated crackers booking web platform built for fast browsing across festive fireworks categories, transparent pricing, cart quantity management, and effortless online booking from mobile or desktop.',
    highlights: [
      'Structured crackers catalog with category browsing',
      'Quick order estimation and booking cart workflow',
      'Mobile-friendly interface for seasonal high-traffic orders',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Web Booking'],
    mockupType: 'commerce',
    mockupMeta: {
      badge: 'Crackers Booking',
      title: 'Krishna Crackers Storefront',
      url: 'krishnacrackers.phynex.in',
      lines: [
        'Browse festive packs & categories',
        'Quick quantity & estimate summary',
      ],
      filters: ['All', 'Sparklers', 'Gift Boxes'],
      tiles: ['Catalog Ready', 'Booking Cart'],
    },
    links: {
      live: 'https://krishnacrackers.phynex.in/',
    },
  },
  {
    id: 'cashew-cloud',
    name: 'Cashew Cloud',
    category: 'E-Commerce Web App',
    status: 'Full-Stack Web',
    date: 'March 2025',
    featured: false,
    shortDescription:
      'Mobile-first e-commerce platform with dynamic product filtering and an interactive shopping cart backed by MongoDB.',
    description:
      'A full-stack, mobile-first e-commerce platform engineered for smooth product discovery, dynamic category and attribute filtering, and a responsive shopping cart backed by MongoDB.',
    highlights: [
      'Mobile-first responsive catalog and checkout flow',
      'Dynamic multi-criteria product filtering',
      'Persistent shopping cart with MongoDB storage',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'MongoDB'],
    mockupType: 'commerce',
    mockupMeta: {
      badge: 'Mobile-First Storefront',
      title: 'Cashew Cloud Catalog',
      url: 'cashewcloud.store',
      filters: ['All', 'Roasted', 'Organic'],
      tiles: ['Filter Ready', 'Cart Synced'],
    },
    links: {
      live: '[CASHEW_CLOUD_URL]',
      github: '[GITHUB_URL]',
    },
  },
  {
    id: 'prepnplay',
    name: 'PrepNPlay',
    category: 'EdTech · Hackathon Build',
    status: '24-Hour Hackathon',
    date: 'Hackathon Project',
    featured: false,
    shortDescription:
      'Interview and placement preparation platform built in 24 hours at Mailam Engineering College covering coding, aptitude, and communication.',
    description:
      'Student-focused interview and placement preparation platform designed and shipped during a 24-hour hackathon at Mailam Engineering College. Combines coding practice, aptitude drills, and communication readiness in an engaging interface.',
    highlights: [
      'Built end-to-end in a 24-hour hackathon sprint',
      'Covers coding practice, aptitude, and communication prep',
      'Gamified student placement workflow',
    ],
    tech: ['React.js', 'JavaScript', 'Node.js'],
    mockupType: 'browser',
    mockupMeta: {
      badge: '24-Hour Hackathon',
      title: 'PrepNPlay Placement Hub',
      url: 'prepnplay.app',
      lines: [
        'Coding rounds & timed aptitude',
        'Communication skill modules',
        'Built at Mailam Engineering College',
      ],
    },
    links: {
      github: '[GITHUB_URL]',
    },
  },
];

export const techStack = [
  { id: 'kotlin', name: 'Kotlin' },
  { id: 'java', name: 'Java' },
  { id: 'react', name: 'React.js' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'mongodb', name: 'MongoDB' },
  { id: 'python', name: 'Python' },
  { id: 'flutter', name: 'Flutter' },
  { id: 'android', name: 'Android' },
  { id: 'websocket', name: 'WebSockets' },
  { id: 'arduino', name: 'Arduino / ESP32' },
];

export const patentHighlight = {
  status: 'Published Patent',
  title: 'Multi-Method Device Pairing and Multi-Threaded Data Transfer Over Wi-Fi Direct',
  summary:
    'A high-speed, secure peer-to-peer file transfer system combining flexible multi-method device pairing with optimized multi-threaded data streams over Wi-Fi Direct.',
  highlights: [
    'Multi-method device discovery & pairing handshake',
    'Multi-threaded chunked transfer over Wi-Fi Direct',
    'Designed for high throughput and secure local exchange',
  ],
  reference: '[PATENT_APPLICATION_OR_PUBLICATION_NO]',
};

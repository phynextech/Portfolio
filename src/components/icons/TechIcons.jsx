// src/components/icons/TechIcons.jsx
// Lightweight inline brand SVG icons (no external icon-font blocking requests).

export function PhynexLogo({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="phynex-mark-grad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0B1020" />
      <rect x="2" y="2" width="60" height="60" rx="14" stroke="url(#phynex-mark-grad)" strokeOpacity="0.45" strokeWidth="2.5" />
      <path
        d="M19 46V18H31.5C38.2 18 42.5 21.8 42.5 27.6C42.5 33.4 38.2 37.2 31.5 37.2H25.2V46H19ZM25.2 31.9H31.1C34.4 31.9 36.3 30.2 36.3 27.6C36.3 25 34.4 23.3 31.1 23.3H25.2V31.9Z"
        fill="#F8FAFC"
      />
      <path d="M36 46L42.5 36.8L49 46H42.8L42.5 45.4L42.2 46H36Z" fill="url(#phynex-mark-grad)" />
      <circle cx="46.5" cy="19.5" r="3.5" fill="url(#phynex-mark-grad)" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function TechIcon({ id, size = 20 }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' };

  switch (id) {
    case 'kotlin':
      return (
        <svg {...props}>
          <path d="M3 3h18L12 12l9 9H3V3z" fill="#7F52FF" />
          <path d="M3 3h9L3 12V3z" fill="#C711E1" />
          <path d="M3 21l9-9 9 9H3z" fill="#E44857" />
        </svg>
      );
    case 'java':
      return (
        <svg {...props}>
          <path d="M8.5 17.5c3.5 1 7.8.4 8.5-.7.5-.8-1-1.3-1-1.3s2.5.4 2.8 1.5c.4 1.3-2.9 2.5-7.4 2.3-4.1-.2-6.2-1.2-5.4-2.1.6-.7 2-.9 2-.9s-1 .5-.5 1.2z" fill="#EA2D2E" />
          <path d="M12.7 3.2c1.4 2-1.6 3.9-1.6 5.8 0 1.4 1.4 2.3 1.4 2.3s-2.4-.9-2.4-2.8c0-1.9 2.6-3.4 2.6-5.3zM15.8 6.4c.8 1.4-1.3 2.7-1.3 4 0 1 .9 1.6.9 1.6s-1.7-.7-1.7-2c0-1.3 2.1-2.4 2.1-3.6z" fill="#5382A1" />
          <path d="M7.5 13.7c3.5.8 7.5.3 8.8-.6.9-.6.5-1.3-.3-1.5 0 0 1.7.3 1.8 1.3.2 1.2-2.2 2.2-6.2 2.2-3.7 0-5.8-.9-5.1-1.8.4-.5 1.3-.7 1.3-.7s-.9.5-.3 1.1z" fill="#5382A1" />
        </svg>
      );
    case 'react':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...props}>
          <path d="M12 2.5L20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5z" fill="#22C55E" fillOpacity="0.16" stroke="#22C55E" strokeWidth="1.6" />
          <path d="M9.5 15.2V8.8l5 6.4V8.8" stroke="#22C55E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg {...props}>
          <path d="M12 2.5c2.8 3.6 4.7 6.8 4.7 10.3 0 3.2-1.8 5.6-4.1 6.7-.3.1-.6.1-.9 0-2.4-1.1-4.2-3.5-4.2-6.7 0-3.5 1.8-6.7 4.5-10.3z" fill="#10B981" />
          <path d="M12 11.5v10" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg {...props}>
          <path d="M11.8 3C8.5 3 8.8 4.4 8.8 4.4v1.9h3.1v.6H7.2S4.5 6.6 4.5 10c0 3.4 2.3 3.3 2.3 3.3h1.4v-1.7s-.1-2.3 2.3-2.3h3.9s2.2 0 2.2-2.1V4.9S17 3 11.8 3zm-1.6 1.2a.7.7 0 110 1.4.7.7 0 010-1.4z" fill="#3B82F6" />
          <path d="M12.2 21c3.3 0 3-1.4 3-1.4v-1.9h-3.1v-.6h4.7s2.7.3 2.7-3.1c0-3.4-2.3-3.3-2.3-3.3h-1.4v1.7s.1 2.3-2.3 2.3H9.6s-2.2 0-2.2 2.1v2.3S7 21 12.2 21zm1.6-1.2a.7.7 0 110-1.4.7.7 0 010 1.4z" fill="#FACC15" />
        </svg>
      );
    case 'flutter':
      return (
        <svg {...props}>
          <path d="M13.8 2.5L4.5 11.8l2.9 2.9 12.2-12.2h-5.8z" fill="#38BDF8" />
          <path d="M13.8 11.1L8.9 16l2.9 2.9 2.9-2.9 4.9-4.9h-5.8z" fill="#0284C7" />
          <path d="M11.8 18.9l2.9 2.6h5.8l-5.8-5.5-2.9 2.9z" fill="#0369A1" />
        </svg>
      );
    case 'android':
      return (
        <svg {...props}>
          <path d="M6.5 11.2C6.5 8 9 5.8 12 5.8s5.5 2.2 5.5 5.4v6.6a1.4 1.4 0 01-1.4 1.4H7.9a1.4 1.4 0 01-1.4-1.4v-6.6z" fill="#22C55E" />
          <path d="M8.7 6.3L7.1 3.7M15.3 6.3l1.6-2.6" stroke="#22C55E" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="9.8" cy="9.2" r="0.9" fill="#070911" />
          <circle cx="14.2" cy="9.2" r="0.9" fill="#070911" />
          <path d="M4.2 11.5v4.8M19.8 11.5v4.8" stroke="#22C55E" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'websocket':
      return (
        <svg {...props}>
          <path d="M7 7l-4 5 4 5M17 7l4 5-4 5" stroke="#818CF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 12h6" stroke="#06B6D4" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.5" fill="#06B6D4" />
        </svg>
      );
    case 'arduino':
      return (
        <svg {...props}>
          <path d="M7.5 16a4 4 0 110-8c2.2 0 3.5 2 4.5 4 1-2 2.3-4 4.5-4a4 4 0 110 8c-2.2 0-3.5-2-4.5-4-1 2-2.3 4-4.5 4z" stroke="#06B6D4" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6.2 12h2.6M15.2 12h2.6M16.5 10.7v2.6" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}

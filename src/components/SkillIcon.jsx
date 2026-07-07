import { skillIcons } from '../data/skillIcons';

/*
 * Custom duotone icons for skills that either have no official logo
 * (abstract AI/ML concepts) or whose downloaded PNGs collided with
 * another skill's icon. Keeps the icon set distinct and cohesive.
 */
const C1 = '#6366f1';
const C2 = '#a855f7';

const base = {
  viewBox: '0 0 24 24',
  width: 40,
  height: 40,
  className: 'skills__icon',
  'aria-hidden': true,
};

export const svgIcons = {
  'generative-ai': (
    <svg {...base}>
      <path d="M12 2l1.7 4.6L18 8l-4.3 1.4L12 14l-1.7-4.6L6 8l4.3-1.4z" fill={C1} />
      <path d="M18 13l.9 2.4L21 16l-2.1.7L18 19l-.9-2.3L15 16l2.1-.6z" fill={C2} />
      <path d="M5.5 15l.6 1.6L8 17l-1.9.6L5.5 19l-.6-1.4L3 17l1.9-.4z" fill={C2} />
    </svg>
  ),
  llms: (
    <svg {...base}>
      <rect x="6" y="6" width="12" height="12" rx="3" fill={C1} />
      <rect x="9.3" y="9.3" width="5.4" height="5.4" rx="1.6" fill="#fff" />
      <g stroke={C2} strokeWidth="1.6" strokeLinecap="round">
        <path d="M9 6V3.5M12 6V3.5M15 6V3.5M9 20.5V18M12 20.5V18M15 20.5V18M6 9H3.5M6 12H3.5M6 15H3.5M20.5 9H18M20.5 12H18M20.5 15H18" />
      </g>
    </svg>
  ),
  rag: (
    <svg {...base}>
      <path d="M6 3h7l5 5v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill={C1} />
      <path d="M13 3l5 5h-5z" fill={C2} />
      <circle cx="10.5" cy="12.5" r="2.8" fill="none" stroke="#fff" strokeWidth="1.6" />
      <line x1="12.6" y1="14.6" x2="15" y2="17" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  'prompt-engineering': (
    <svg {...base}>
      <rect x="3" y="4" width="18" height="16" rx="3" fill={C1} />
      <path d="M7 9.5l3 2.5-3 2.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12.5" y1="15" x2="16.5" y2="15" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  'ai-agents': (
    <svg {...base}>
      <circle cx="12" cy="3.5" r="1.6" fill={C2} />
      <line x1="12" y1="5" x2="12" y2="8" stroke={C2} strokeWidth="2" />
      <rect x="4.5" y="8" width="15" height="10" rx="3.5" fill={C1} />
      <circle cx="9.5" cy="13" r="1.6" fill="#fff" />
      <circle cx="14.5" cy="13" r="1.6" fill="#fff" />
      <line x1="2.5" y1="12" x2="2.5" y2="15" stroke={C1} strokeWidth="2" strokeLinecap="round" />
      <line x1="21.5" y1="12" x2="21.5" y2="15" stroke={C1} strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  nlp: (
    <svg {...base}>
      <path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 16H10l-4.5 3.2V16H4a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 4 5z" fill={C1} />
      <line x1="6.5" y1="9" x2="17.5" y2="9" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="6.5" y1="12" x2="14" y2="12" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  'sentiment-analysis': (
    <svg {...base}>
      <circle cx="12" cy="12" r="9" fill={C1} />
      <circle cx="9" cy="10" r="1.4" fill="#fff" />
      <circle cx="15" cy="10" r="1.4" fill="#fff" />
      <path d="M8 14.2c1 1.4 2.4 2.1 4 2.1s3-.7 4-2.1" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  'fine-tuning': (
    <svg {...base}>
      <g stroke={C1} strokeWidth="2.2" strokeLinecap="round">
        <line x1="4" y1="7" x2="20" y2="7" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="17" x2="20" y2="17" />
      </g>
      <circle cx="9" cy="7" r="2.6" fill={C2} />
      <circle cx="15" cy="12" r="2.6" fill={C2} />
      <circle cx="8" cy="17" r="2.6" fill={C2} />
    </svg>
  ),
  'vector-databases': (
    <svg {...base}>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" fill={C1} />
      <circle cx="12" cy="8" r="1.6" fill="#fff" />
      <circle cx="8.5" cy="14" r="1.6" fill="#fff" />
      <circle cx="15.5" cy="14" r="1.6" fill="#fff" />
      <g stroke="#fff" strokeWidth="1.1" opacity="0.85">
        <line x1="12" y1="8" x2="8.5" y2="14" />
        <line x1="12" y1="8" x2="15.5" y2="14" />
        <line x1="8.5" y1="14" x2="15.5" y2="14" />
      </g>
    </svg>
  ),
  aspnetcore: (
    <svg {...base}>
      <circle cx="12" cy="12" r="9" fill={C1} />
      <ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="#fff" strokeWidth="1.4" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="#fff" strokeWidth="1.4" />
      <path d="M4.5 8.5h15M4.5 15.5h15" stroke="#fff" strokeWidth="1.2" opacity="0.8" />
    </svg>
  ),
  nltk: (
    <svg {...base}>
      <path d="M12 6C9.8 4.6 6.4 4.6 4 5.2v12.6c2.4-.6 5.8-.6 8 .8 2.2-1.4 5.6-1.4 8-.8V5.2C17.6 4.6 14.2 4.6 12 6z" fill={C1} />
      <line x1="12" y1="6" x2="12" y2="18.6" stroke="#fff" strokeWidth="1.3" />
      <path d="M6 8.5h3.5M6 11h3.5M14.5 8.5H18M14.5 11H18" stroke="#fff" strokeWidth="1.1" opacity="0.85" />
    </svg>
  ),
  postgresql: (
    <svg {...base}>
      <path d="M12 3.5c4.7 0 8 2.5 8 7 0 4-2.4 8.5-5 8.5-1 0-1.5-.6-2-1.3-.4.6-1 1.3-2 1.3-3 0-5-4.5-5-8.5 0-4.5 3.3-7 6-7z" fill="#336791" />
      <path d="M9 18.5c0 1.3-.4 2-1.2 2M13.5 17.8c.3 1.6 1 2.2 1.8 2.2" fill="none" stroke="#336791" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9.3" cy="10" r="1.2" fill="#fff" />
      <circle cx="14.7" cy="10" r="1.2" fill="#fff" />
    </svg>
  ),
  sql: (
    <svg {...base}>
      <ellipse cx="12" cy="6" rx="7" ry="3" fill={C2} />
      <path d="M5 6v5c0 1.66 3.13 3 7 3s7-1.34 7-3V6" fill={C1} />
      <path d="M5 11v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" fill={C1} />
      <ellipse cx="12" cy="6" rx="7" ry="3" fill="none" stroke="#fff" strokeWidth="1.1" opacity="0.6" />
    </svg>
  ),
  langchain: (
    <svg {...base}>
      <rect x="3" y="9.5" width="10" height="5" rx="2.5" fill="none" stroke={C1} strokeWidth="2.2" transform="rotate(-45 8 12)" />
      <rect x="11" y="9.5" width="10" height="5" rx="2.5" fill="none" stroke={C2} strokeWidth="2.2" transform="rotate(-45 16 12)" />
    </svg>
  ),
};

export default function SkillIcon({ icon, name }) {
  if (icon && svgIcons[icon]) {
    return svgIcons[icon];
  }
  const src = icon ? skillIcons[icon] : null;
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className="skills__icon"
        loading="lazy"
        width={40}
        height={40}
      />
    );
  }
  return name;
}

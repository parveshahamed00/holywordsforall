import React from 'react';

interface TraditionIconProps {
  traditionId: string;
  className?: string;
}

/**
 * Renders respectful, minimal, local SVG emblems for each of the 12 traditions.
 * Returns null if an unknown tradition ID has no verified symbol.
 */
export const TraditionIcon: React.FC<TraditionIconProps> = ({ traditionId, className = 'w-5 h-5' }) => {
  switch (traditionId) {
    case 'christianity':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.25v17.5M7.25 8.5h9.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'islam':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.6 3.7a8.5 8.5 0 1 0 5.65 14.83 7.1 7.1 0 0 1-9.4-10.35A8.46 8.46 0 0 1 13.6 3.7Z" />
          <polygon points="16.90,6.80 17.52,8.55 19.37,8.60 17.90,9.72 18.43,11.50 16.90,10.45 15.37,11.50 15.90,9.72 14.43,8.60 16.28,8.55" />
        </svg>
      );

    case 'hinduism':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          {/* Devanagari Om (ॐ) */}
          <path
            d="M4.8 7.8c1.45-1.35 3.85-1.65 5.25-.45 1.25 1.05 1.1 2.8-.35 3.65-.7.4-1.5.58-2.3.6 2.05.22 3.7 1.55 3.7 3.6 0 2.25-2.05 3.9-4.7 3.9-1.95 0-3.5-.85-4.3-2.2"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.4 11.6c1.55-.85 3.2-.75 4.35.3 1.15 1.05 1.4 2.9 2.85 3.75 1.45.85 3.3.25 3.95-1.4.6-1.5-.1-3.35-1.6-3.85-1.2-.42-2.55.15-3 1.25"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.8 4.8c1.3 1.5 3.75 1.5 5.05 0"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="13.35" cy="2.8" r="1.1" fill="currentColor" />
        </svg>
      );

    case 'buddhism':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 9.7V3.1M13.63 10.37l4.66-4.66M14.3 12h6.6M13.63 13.63l4.66 4.66M12 14.3v6.6M10.37 13.63l-4.66 4.66M9.7 12H3.1M10.37 10.37 5.71 5.71"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <circle cx="12" cy="2.6" r="0.9" fill="currentColor" />
          <circle cx="18.65" cy="5.35" r="0.9" fill="currentColor" />
          <circle cx="21.4" cy="12" r="0.9" fill="currentColor" />
          <circle cx="18.65" cy="18.65" r="0.9" fill="currentColor" />
          <circle cx="12" cy="21.4" r="0.9" fill="currentColor" />
          <circle cx="5.35" cy="18.65" r="0.9" fill="currentColor" />
          <circle cx="2.6" cy="12" r="0.9" fill="currentColor" />
          <circle cx="5.35" cy="5.35" r="0.9" fill="currentColor" />
        </svg>
      );

    case 'sikhism':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          {/* Central double-edged Khanda sword */}
          <path
            d="M12 2.4l1.15 2.4v10.9L12 17.1l-1.15-1.4V4.8L12 2.4Z"
            fill="currentColor"
          />
          <path d="M12 17.1v4.4M10.2 19.6h3.6" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
          {/* Chakkar */}
          <circle cx="12" cy="10.8" r="4.3" stroke="currentColor" strokeWidth="1.65" />
          {/* Flanking Kirpans */}
          <path
            d="M8.6 19.6C4.8 17.4 3.4 13.2 4.3 8.4c.3-1.4.8-2.3 1.4-2.8-.1 2.9.6 6.4 3.1 10.5l1.3 2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 19.6c3.8-2.2 5.2-6.4 4.3-11.2-.3-1.4-.8-2.3-1.4-2.8.1 2.9-.6 6.4-3.1 10.5l-1.3 2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'judaism':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,3 19.79,16.5 4.21,16.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <polygon
            points="12,21 4.21,7.5 19.79,7.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'jainism':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          {/* Open Ahimsa Palm */}
          <path
            d="M7.8 12.2V6.3a1.05 1.05 0 0 1 2.1 0v4.7V4.4a1.05 1.05 0 0 1 2.1 0v6.6V4.1a1.05 1.05 0 0 1 2.1 0v6.9V6.1a1.05 1.05 0 0 1 2.1 0v6.7l1.35-1.5a1.05 1.05 0 0 1 1.6 1.35l-2.35 4.35c-.9 1.6-2.45 2.7-4.55 2.7h-1.85c-2.65 0-4.4-1.85-4.4-4.4v-3.1Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Simplified crisp Dharma Chakra inside palm */}
          <circle cx="12" cy="14.9" r="2.25" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M12 12.7v4.4M9.8 14.9h4.4"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'zoroastrianism':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          {/* Clean minimalist Faravahar */}
          <circle cx="12" cy="12.6" r="2.45" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="5.4" r="1.3" fill="currentColor" />
          <path
            d="M12 10.15V7.1M10 8.5l2 .75 2.1-.95"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Balanced sweeping wings */}
          <path
            d="M9.6 11.4H3c.7 1.7 2.1 2.7 4 3h2.7M14.4 11.4H21c-.7 1.7-2.1 2.7-4 3h-2.7"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Tail fan & ribbons */}
          <path
            d="M10.7 14.8l-1.6 4.4h5.8l-1.6-4.4M9.6 14.5c-1 1.7-2.2 2.6-3.7 3M14.4 14.5c1 1.7 2.2 2.6 3.7 3"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'bahai':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12.00,2.50 13.57,7.68 18.11,4.72 15.98,9.70 21.36,10.35 16.53,12.80 20.23,16.75 14.96,15.52 15.25,20.93 12.00,16.60 8.75,20.93 9.04,15.52 3.77,16.75 7.47,12.80 2.64,10.35 8.02,9.70 5.89,4.72 10.43,7.68"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        </svg>
      );

    case 'taoism':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 3a9 9 0 0 1 0 18 4.5 4.5 0 0 1 0-9 4.5 4.5 0 0 0 0-9Z"
            fill="currentColor"
          />
          <circle cx="12" cy="7.5" r="1.35" fill="#ffffff" />
          <circle cx="12" cy="16.5" r="1.35" fill="currentColor" />
        </svg>
      );

    case 'confucianism':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          {/* Traditional character 仁 (Ren — Humaneness / Benevolence) */}
          <path
            d="M8.8 4.8C7.7 8.1 6 10.9 3.8 12.9M7.2 9.1v10.2M11.6 8.3h7.6M10.2 17.7h10"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'shinto':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          {/* Torii Gate */}
          <path
            d="M3 6.2c3 1.3 6 1.6 9 1.6s6-.3 9-1.6M4.8 8.8h14.4M5 12h14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M7.6 8.8l-.6 11M16.4 8.8l.6 11M12 8.8V12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return null;
  }
};

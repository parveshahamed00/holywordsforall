import React from 'react';

const TOOLS_COUNTER_LINK_URL = 'https://toolszu.com/tools/website-visitor-counter/';
const TOOLS_COUNTER_IMAGE_URL =
  'https://toolszu.com/tools/website-visitor-counter/tracker.php?id=3a82cdf483650328ee5bdf0a8a26dd16a3c338cc96aea0ca2a6656e1ce231582';

export const VisitorCounter: React.FC = () => {
  return (
    <a
      href={TOOLS_COUNTER_LINK_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Total Visitors"
      title="Total Visitors"
      className="group inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-white py-1 pl-1.5 pr-3 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_3px_10px_rgba(0,0,0,0.025)] transition-[border-color,box-shadow] duration-200 hover:border-[#D4D4D8] hover:shadow-[0_3px_12px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#202124] motion-reduce:transition-none"
    >
      <span
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#ECECEC] bg-[#F7F7F8] text-[#202124] transition-colors duration-200 group-hover:bg-[#F0F1F3] motion-reduce:transition-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" className="protected-asset h-3.5 w-3.5">
          <path
            d="M5 7.2 6.4 9.1M12 4.8v2.3M19 7.2 17.6 9.1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M2.5 13.5C5.2 9.3 8.4 7.7 12 7.7s6.8 1.6 9.5 5.8c-2.7 4.2-5.9 5.8-9.5 5.8s-6.8-1.6-9.5-5.8Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="13.5"
            r="3.3"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.35"
          />
          <circle cx="12" cy="13.5" r="1.75" fill="currentColor" />
          <circle cx="12.7" cy="12.75" r="0.6" fill="#ffffff" />
        </svg>
      </span>

      <span className="font-sans text-[12px] font-medium tracking-tight text-[#5F6368]">
        Total Visitors
      </span>

      <span className="h-3 w-px bg-[#EAEAEA]" aria-hidden="true" />

      <span className="inline-flex h-[22px] items-center overflow-hidden rounded bg-white">
        <img
          src={TOOLS_COUNTER_IMAGE_URL}
          alt="Total Visitors"
          className="block h-[26px] w-auto max-w-none -mx-1 border-0 text-white opacity-85 invert select-none"
        />
      </span>
    </a>
  );
};

import React from 'react';
import { VisitorCounter } from './VisitorCounter';

interface HeaderProps {
  onExploreNewQuotes: () => void;
  refreshSpinCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onExploreNewQuotes, refreshSpinCount }) => {
  return (
    <header className="border-b border-[#EEEEEE] bg-white">
      <div className="relative mx-auto max-w-[1280px] px-4 pt-5 pb-10 text-center sm:px-6 md:py-14 lg:px-8">
        <div className="mb-5 flex justify-end md:mb-0 md:absolute md:top-7 md:right-6 lg:right-8">
          <VisitorCounter />
        </div>

        <h1 className="font-sans text-[28px] font-semibold tracking-tight text-[#202124] sm:text-4xl">
          HolyWordsForAll
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl font-sans text-[15px] leading-relaxed text-[#666666] sm:mt-3 sm:text-[17px]">
          Wisdom from sacred texts around the world.
        </p>

        <div className="mt-6 flex justify-center sm:mt-7">
          <button
            type="button"
            onClick={onExploreNewQuotes}
            className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-[#202124] bg-[#202124] px-6 py-2.5 font-sans text-sm font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-all duration-200 hover:bg-[#33353A] hover:shadow-[0_3px_10px_rgba(0,0,0,0.10)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#202124] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            <svg
              key={refreshSpinCount}
              viewBox="0 0 24 24"
              fill="none"
              className={`protected-asset h-4 w-4 ${refreshSpinCount > 0 ? 'animate-refresh-turn' : ''}`}
              aria-hidden="true"
            >
              <path
                d="M20 11a8.1 8.1 0 0 0-15.5-2M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2M20 19v-4h-4"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Explore New Quotes</span>
          </button>
        </div>
      </div>
    </header>
  );
};

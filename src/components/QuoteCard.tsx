import React, { useId, useState } from 'react';
import { getTraditionStyle } from '../config/traditions';
import type { SacredQuote, SacredTradition } from '../types/quotes';
import { formatQuotePreview } from '../utils/textTruncate';
import { TraditionIcon } from './TraditionIcon';

interface QuoteCardProps {
  tradition: SacredTradition;
  quote: SacredQuote;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({ tradition, quote }) => {
  const [expandedQuoteId, setExpandedQuoteId] = useState<string | null>(null);
  const isExpanded = expandedQuoteId === quote.id;

  const quoteBodyId = useId();
  const theme = getTraditionStyle(tradition.id);
  const { isTruncated, previewText, fullText } = formatQuotePreview(quote.text);
  const displayedText = isExpanded || !isTruncated ? fullText : previewText;

  const handleToggleExpand = () => {
    setExpandedQuoteId(isExpanded ? null : quote.id);
  };

  return (
    <article
      data-tradition={tradition.id}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EEEEEE] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.025),0_6px_18px_rgba(0,0,0,0.02)] transition-[box-shadow,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#E2E2E2] hover:shadow-[0_6px_22px_rgba(0,0,0,0.055)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      aria-label={`${tradition.name} scripture quote`}
    >
      {/* Subtle tradition-specific top accent rule */}
      <div className="tradition-accent-bar h-[3px] w-full shrink-0" aria-hidden="true" />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* 1. Religion name heading + 2. Right-aligned respectful symbol */}
        <div className="flex items-center justify-between gap-3 border-b border-[#F3F3F3] pb-3.5">
          <h2 className="tradition-heading font-sans text-[18px] font-semibold tracking-tight leading-snug sm:text-[19px]">
            {tradition.name}
          </h2>

          <div
            className="tradition-badge inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
            aria-hidden="true"
            title={theme.symbolTitle}
          >
            <TraditionIcon traditionId={tradition.id} className="protected-asset h-[22px] w-[22px]" />
          </div>
        </div>

        {/* 3. Sacred text / book name */}
        {quote.book ? (
          <p className="mt-4 font-sans text-[13px] font-medium tracking-wide text-[#5F6368]">
            {quote.book}
          </p>
        ) : null}

        {/* 4. Quotation in Lora + 7. Read more / Read less for > 150 chars */}
        <div key={quote.id} className="animate-quote-fade mt-2.5 flex-1">
          <blockquote className="m-0">
            <p
              key={isExpanded ? 'expanded' : 'collapsed'}
              id={quoteBodyId}
              className="animate-passage-reveal font-serif text-[16px] leading-[1.72] text-[#202124] sm:text-[17px]"
            >
              {displayedText}
            </p>
          </blockquote>

          {isTruncated ? (
            <button
              type="button"
              onClick={handleToggleExpand}
              aria-expanded={isExpanded}
              aria-controls={quoteBodyId}
              className="tradition-read-toggle mt-1.5 -ml-1 inline-flex min-h-[36px] cursor-pointer items-center rounded px-1 py-1 font-sans text-[13.5px] font-medium underline decoration-1 underline-offset-4 transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {isExpanded ? 'Read less' : 'Read more'}
            </button>
          ) : null}
        </div>

        {/* 5. Exact scripture reference + 6. Translation info where available */}
        <footer className="mt-5 border-t border-[#F4F4F4] pt-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            {quote.reference ? (
              <cite className="font-sans text-[13.5px] font-medium not-italic text-[#202124]">
                {quote.reference}
              </cite>
            ) : null}

            {quote.source_url ? (
              <a
                href={quote.source_url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                draggable={false}
                className="font-sans text-xs text-[#666666] underline decoration-[#D6D6D6] underline-offset-3 transition-colors hover:text-[#202124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202124]"
                aria-label={`View source for ${tradition.name}, ${quote.reference || quote.book}`}
              >
                Source ↗
              </a>
            ) : null}
          </div>

          {quote.translation ? (
            <p className="mt-1 font-sans text-xs leading-relaxed text-[#666666]">
              {quote.translation}
            </p>
          ) : null}
        </footer>
      </div>
    </article>
  );
};

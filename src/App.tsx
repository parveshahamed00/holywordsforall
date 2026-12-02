import React, { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuoteCard } from './components/QuoteCard';
import type { SelectedTraditionQuote } from './types/quotes';
import { validateAndNormalizeDataset } from './utils/dataLoader';
import { selectQuotesForAllTraditions, selectionsToIdMap } from './utils/quoteSelector';
import { loadPreviousQuoteIds, saveCurrentQuoteIds } from './utils/storage';

export const App: React.FC = () => {
  const { traditions } = useMemo(() => validateAndNormalizeDataset(), []);

  const [selections, setSelections] = useState<SelectedTraditionQuote[]>(() => {
    const previousIds = loadPreviousQuoteIds();
    return selectQuotesForAllTraditions(traditions, previousIds).selections;
  });

  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    if (selections.length > 0) {
      saveCurrentQuoteIds(selectionsToIdMap(selections));
    }
  }, [selections]);

  const handleExploreNewQuotes = () => {
    setSelections((current) => {
      const currentIds = selectionsToIdMap(current);
      return selectQuotesForAllTraditions(traditions, currentIds).selections;
    });
    setRefreshCount((count) => count + 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#202124] antialiased">
      <Header
        onExploreNewQuotes={handleExploreNewQuotes}
        refreshSpinCount={refreshCount}
      />

      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {refreshCount > 0
              ? `Updated all ${selections.length} religious traditions with newly selected quotes.`
              : ''}
          </div>

          {selections.length > 0 ? (
            <section aria-label="Sacred passages across 12 traditions">
              <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-7 xl:grid-cols-3">
                {selections.map(({ tradition, quote }) => (
                  <QuoteCard
                    key={tradition.id}
                    tradition={tradition}
                    quote={quote}
                  />
                ))}
              </div>
            </section>
          ) : (
            <div className="rounded-2xl border border-[#EEEEEE] bg-white p-8 text-center">
              <p className="font-sans text-base text-[#666666]">
                No sacred quotations are currently available to display.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;

import type { SacredQuote, SacredTradition, SelectedTraditionQuote } from '../types/quotes';
import type { QuoteIdMap } from './storage';

export type RandomIndexProvider = (maxExclusive: number) => number;

/**
 * Returns an unbiased random integer in [0, maxExclusive).
 * Prefers Web Crypto API (`crypto.getRandomValues`) with rejection sampling,
 * falling back to `Math.random` if Web Crypto is unavailable.
 */
export function getCryptoRandomIndex(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new RangeError(`maxExclusive must be a positive integer, received ${maxExclusive}`);
  }

  if (maxExclusive === 1) {
    return 0;
  }

  const cryptoApi = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;

  if (cryptoApi && typeof cryptoApi.getRandomValues === 'function') {
    const uint32Range = 0x1_0000_0000;
    const limit = Math.floor(uint32Range / maxExclusive) * maxExclusive;
    const buffer = new Uint32Array(1);

    let randomValue = 0;
    do {
      cryptoApi.getRandomValues(buffer);
      randomValue = buffer[0];
    } while (randomValue >= limit);

    return randomValue % maxExclusive;
  }

  return Math.floor(Math.random() * maxExclusive);
}

/**
 * Selects a single random quote for one tradition independently.
 * Excludes `previousQuoteId` whenever alternative valid quotes exist.
 */
export function selectRandomQuoteForTradition(
  quotes: SacredQuote[],
  previousQuoteId?: string,
  randomIndex: RandomIndexProvider = getCryptoRandomIndex,
): SacredQuote | null {
  const validQuotes = quotes.filter(
    (quote) => quote && typeof quote.id === 'string' && typeof quote.text === 'string' && quote.text.trim().length > 0,
  );

  if (validQuotes.length === 0) {
    return null;
  }

  if (validQuotes.length === 1) {
    return validQuotes[0];
  }

  const candidates = previousQuoteId
    ? validQuotes.filter((quote) => quote.id !== previousQuoteId)
    : validQuotes;

  const pool = candidates.length > 0 ? candidates : validQuotes;
  const chosenIndex = randomIndex(pool.length);
  const safeIndex = chosenIndex >= 0 && chosenIndex < pool.length ? chosenIndex : 0;

  return pool[safeIndex];
}

/**
 * Selects one random quote independently for each religious tradition,
 * avoiding immediately repeating any quote ID from `previousIds`.
 */
export function selectQuotesForAllTraditions(
  traditions: SacredTradition[],
  previousIds: QuoteIdMap = {},
  randomIndex: RandomIndexProvider = getCryptoRandomIndex,
): {
  selections: SelectedTraditionQuote[];
  quoteIdMap: QuoteIdMap;
} {
  const selections: SelectedTraditionQuote[] = [];
  const quoteIdMap: QuoteIdMap = {};

  for (const tradition of traditions) {
    const chosen = selectRandomQuoteForTradition(
      tradition.quotes,
      previousIds[tradition.id],
      randomIndex,
    );

    if (chosen) {
      selections.push({ tradition, quote: chosen });
      quoteIdMap[tradition.id] = chosen.id;
    }
  }

  return { selections, quoteIdMap };
}

/**
 * Helper to extract a traditionId -> quoteId map from existing selections.
 */
export function selectionsToIdMap(selections: SelectedTraditionQuote[]): QuoteIdMap {
  const map: QuoteIdMap = {};
  for (const item of selections) {
    map[item.tradition.id] = item.quote.id;
  }
  return map;
}

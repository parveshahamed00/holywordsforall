import { describe, expect, it } from 'vitest';
import { getTraditionStyle } from '../config/traditions';
import { validateAndNormalizeDataset } from './dataLoader';
import {
  getCryptoRandomIndex,
  selectQuotesForAllTraditions,
  selectRandomQuoteForTradition,
} from './quoteSelector';
import { loadPreviousQuoteIds, saveCurrentQuoteIds } from './storage';

describe('quoteSelector', () => {
  it('avoids repeating the immediately previous quote when alternatives exist', () => {
    const quotes = [
      { id: 'q-1', text: 'First quote', book: 'Book', reference: '1:1' },
      { id: 'q-2', text: 'Second quote', book: 'Book', reference: '1:2' },
    ];

    for (let i = 0; i < 25; i++) {
      const picked = selectRandomQuoteForTradition(quotes, 'q-1');
      expect(picked?.id).toBe('q-2');
    }
  });

  it('returns the sole valid quote when only one quote exists', () => {
    const quotes = [{ id: 'only', text: 'Only quote', book: 'Book', reference: '1:1' }];
    expect(selectRandomQuoteForTradition(quotes, 'only')?.id).toBe('only');
  });

  it('selects 12 valid quotes independently and never repeats previous IDs', () => {
    const { traditions } = validateAndNormalizeDataset();
    const first = selectQuotesForAllTraditions(traditions, {});
    expect(first.selections).toHaveLength(12);

    const second = selectQuotesForAllTraditions(traditions, first.quoteIdMap);
    expect(second.selections).toHaveLength(12);

    for (const item of second.selections) {
      expect(item.quote.id).not.toBe(first.quoteIdMap[item.tradition.id]);
      expect(item.quote.text.trim().length).toBeGreaterThan(0);
    }
  });

  it('produces indices strictly within [0, maxExclusive)', () => {
    for (let i = 0; i < 100; i++) {
      const idx = getCryptoRandomIndex(60);
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(60);
    }
  });

  it('every tradition has a configured style', () => {
    const { traditions } = validateAndNormalizeDataset();
    for (const t of traditions) {
      expect(getTraditionStyle(t.id).accentColor).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });
});

describe('storage safety', () => {
  it('handles unavailable or throwing localStorage gracefully', () => {
    const brokenStorage = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };

    expect(loadPreviousQuoteIds(brokenStorage)).toEqual({});
    expect(saveCurrentQuoteIds({ christianity: 'christianity-001' }, brokenStorage)).toBe(false);
    expect(loadPreviousQuoteIds(null)).toEqual({});
    expect(saveCurrentQuoteIds({ christianity: 'christianity-001' }, null)).toBe(false);
  });

  it('handles corrupted JSON in localStorage safely', () => {
    const corruptStorage = {
      getItem: () => '{not-valid-json',
      setItem: () => {},
    };
    expect(loadPreviousQuoteIds(corruptStorage)).toEqual({});
  });
});

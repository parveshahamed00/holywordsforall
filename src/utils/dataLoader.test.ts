import { describe, expect, it } from 'vitest';
import { validateAndNormalizeDataset } from './dataLoader';

describe('validateAndNormalizeDataset', () => {
  it('loads and validates all 12 traditions and 720 quotes from sacred_quotes.json', () => {
    const { traditions, report } = validateAndNormalizeDataset();

    expect(report.isValid).toBe(true);
    expect(report.traditionCount).toBe(12);
    expect(report.validQuoteCount).toBe(720);
    expect(report.skippedQuotes).toBe(0);
    expect(report.issues).toEqual([]);
    expect(Object.isFrozen(traditions)).toBe(true);
    expect(Object.isFrozen(traditions[0])).toBe(true);
    expect(Object.isFrozen(traditions[0].quotes[0])).toBe(true);

    const seenIds = new Set<string>();
    for (const tradition of traditions) {
      expect(tradition.quotes.length).toBe(60);
      for (const quote of tradition.quotes) {
        expect(seenIds.has(quote.id)).toBe(false);
        seenIds.add(quote.id);
        expect(quote.text.trim().length).toBeGreaterThan(0);
        expect(quote.book.trim().length).toBeGreaterThan(0);
        expect(quote.reference.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('safely filters malformed quotes and handles missing optional fields without throwing', () => {
    const sample = {
      religions: [
        {
          id: 'test-tradition',
          name: 'Test Tradition',
          texts: ['Fallback Book'],
          quotes: [
            { id: 'q1', text: '   ', book: 'Book', reference: '1:1' },
            {
              id: 'q2',
              text: 'Valid quote without translation or valid URL.',
              reference: '2:1',
              source_url: 'javascript:alert(1)',
            },
          ],
        },
      ],
    };

    const { traditions, report } = validateAndNormalizeDataset(sample);
    expect(traditions).toHaveLength(1);
    expect(traditions[0].quotes).toHaveLength(1);
    expect(traditions[0].quotes[0].id).toBe('q2');
    expect(traditions[0].quotes[0].book).toBe('Fallback Book');
    expect(traditions[0].quotes[0].translation).toBeUndefined();
    expect(traditions[0].quotes[0].source_url).toBeUndefined();
    expect(report.skippedQuotes).toBe(1);
  });
});

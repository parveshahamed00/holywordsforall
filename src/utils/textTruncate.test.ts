import { describe, expect, it } from 'vitest';
import { formatQuotePreview } from './textTruncate';

describe('formatQuotePreview', () => {
  it('does not truncate quotes of 150 characters or fewer', () => {
    const exact150 = 'a'.repeat(150);
    const result = formatQuotePreview(exact150);

    expect(result.isTruncated).toBe(false);
    expect(result.previewText).toBe(exact150);
    expect(result.fullText).toBe(exact150);
  });

  it('truncates quotes exceeding 150 characters while preserving complete words and original fullText', () => {
    const longQuote =
      'For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end and a bright future ahead.';
    expect(longQuote.length).toBeGreaterThan(150);

    const result = formatQuotePreview(longQuote);
    expect(result.isTruncated).toBe(true);
    expect(result.fullText).toBe(longQuote);
    expect(result.previewText.endsWith('…')).toBe(true);
    expect(result.previewText.length).toBeLessThanOrEqual(151);
    expect(result.previewText).not.toMatch(/[,;:\s]…$/);
  });

  it('cleans trailing comma before ellipsis while preserving complete words', () => {
    const commaNearBoundary =
      'As when one layeth his worn-out robes away, and taking new ones, sayeth, These will I wear today! So putteth by the spirit lightly its garb of flesh, and passeth.';
    const result = formatQuotePreview(commaNearBoundary);
    expect(result.isTruncated).toBe(true);
    expect(result.previewText).toMatch(/flesh…$/);
  });
});

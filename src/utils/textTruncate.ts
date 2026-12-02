export const MAX_PREVIEW_LENGTH = 150;

export interface FormattedQuoteText {
  isTruncated: boolean;
  previewText: string;
  fullText: string;
}

/**
 * Computes a clean collapsed preview for quotes exceeding 150 characters
 * without modifying the original quote string.
 */
export function formatQuotePreview(
  rawText: string,
  maxLength: number = MAX_PREVIEW_LENGTH,
): FormattedQuoteText {
  const fullText = typeof rawText === 'string' ? rawText : '';

  if (fullText.length <= maxLength) {
    return {
      isTruncated: false,
      previewText: fullText,
      fullText,
    };
  }

  let cut = fullText.slice(0, maxLength);
  const nextChar = fullText[maxLength] ?? '';

  // If the cut lands mid-word, step back to the preceding whitespace boundary
  // so complete words are preserved wherever possible.
  if (nextChar && !/[\s.,;:!?—–\-)'"”’\]]/.test(nextChar)) {
    const lastSpace = cut.lastIndexOf(' ');
    if (lastSpace > Math.floor(maxLength * 0.5)) {
      cut = cut.slice(0, lastSpace);
    }
  }

  // Clean trailing spaces or dangling trailing punctuation before the ellipsis.
  cut = cut.replace(/[\s,;:"'“‘(\-—–]+$/, '');

  if (!cut) {
    cut = fullText.slice(0, maxLength).trimEnd();
  }

  return {
    isTruncated: true,
    previewText: `${cut}…`,
    fullText,
  };
}

import rawDataset from '../data/sacred_quotes.json';
import type {
  DatasetValidationReport,
  SacredQuote,
  SacredQuotesDataset,
  SacredTradition,
} from '../types/quotes';

function asNonEmptyString(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Validates a URL string to ensure only safe http/https URLs are accepted.
 */
export function sanitizeSourceUrl(url: unknown): string | undefined {
  const raw = asNonEmptyString(url);
  if (!raw) {
    return undefined;
  }

  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }

  return undefined;
}

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const prop of Object.values(value as Record<string, unknown>)) {
      deepFreeze(prop);
    }
  }
  return value;
}

/**
 * Normalizes and validates the sacred quotes dataset without mutating the source JSON.
 */
export function validateAndNormalizeDataset(dataset: unknown = rawDataset): {
  traditions: SacredTradition[];
  report: DatasetValidationReport;
} {
  const issues: string[] = [];

  if (!dataset || typeof dataset !== 'object' || !Array.isArray((dataset as SacredQuotesDataset).religions)) {
    return {
      traditions: [],
      report: {
        isValid: false,
        traditionCount: 0,
        validQuoteCount: 0,
        skippedQuotes: 0,
        issues: ['Dataset is missing a valid religions array.'],
      },
    };
  }

  const rawReligions = (dataset as SacredQuotesDataset).religions;
  const seenQuoteIds = new Set<string>();
  const normalizedTraditions: SacredTradition[] = [];
  let validQuoteCount = 0;
  let skippedQuotes = 0;

  for (const rawTradition of rawReligions) {
    if (!rawTradition || typeof rawTradition !== 'object') {
      issues.push('Encountered an invalid tradition entry.');
      continue;
    }

    const id = asNonEmptyString(rawTradition.id);
    const name = asNonEmptyString(rawTradition.name);
    if (!id || !name) {
      issues.push('Encountered a tradition missing id or name.');
      continue;
    }

    const rawQuotes = Array.isArray(rawTradition.quotes) ? rawTradition.quotes : [];
    const fallbackBook = Array.isArray(rawTradition.texts)
      ? asNonEmptyString(rawTradition.texts[0]) ?? name
      : name;

    const validQuotes: SacredQuote[] = [];

    for (const rawQuote of rawQuotes) {
      if (!rawQuote || typeof rawQuote !== 'object') {
        skippedQuotes += 1;
        issues.push(`${id}: skipped malformed quote entry.`);
        continue;
      }

      const quoteId = asNonEmptyString(rawQuote.id);
      const quoteText = typeof rawQuote.text === 'string' && rawQuote.text.trim().length > 0
        ? rawQuote.text
        : undefined;

      if (!quoteId || !quoteText) {
        skippedQuotes += 1;
        issues.push(`${id}: skipped quote missing id or non-empty text.`);
        continue;
      }

      if (seenQuoteIds.has(quoteId)) {
        issues.push(`Duplicate quote ID detected: ${quoteId}`);
      }
      seenQuoteIds.add(quoteId);

      const book = asNonEmptyString(rawQuote.book) ?? fallbackBook;
      const reference = asNonEmptyString(rawQuote.reference) ?? '';
      const translation = asNonEmptyString(rawQuote.translation);
      const sourceUrl = sanitizeSourceUrl(rawQuote.source_url);

      if (!asNonEmptyString(rawQuote.book)) {
        issues.push(`${quoteId}: missing book field.`);
      }
      if (!reference) {
        issues.push(`${quoteId}: missing reference field.`);
      }

      validQuotes.push({
        id: quoteId,
        text: quoteText,
        book,
        reference,
        translation,
        source_url: sourceUrl,
      });
      validQuoteCount += 1;
    }

    if (validQuotes.length === 0) {
      issues.push(`${id}: no valid quotations available.`);
    }

    normalizedTraditions.push({
      id,
      name,
      texts: Array.isArray(rawTradition.texts) ? [...rawTradition.texts] : undefined,
      quotes: validQuotes,
    });
  }

  return {
    traditions: deepFreeze(normalizedTraditions),
    report: {
      isValid: normalizedTraditions.length === 12 && skippedQuotes === 0 && issues.length === 0,
      traditionCount: normalizedTraditions.length,
      validQuoteCount,
      skippedQuotes,
      issues,
    },
  };
}

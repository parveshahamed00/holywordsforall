const STORAGE_KEY = 'holywordsforall:last-quotes:v1';

export type QuoteIdMap = Record<string, string>;

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function getDefaultStorage(): StorageAdapter | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Safely reads the last shown quote ID per tradition from localStorage.
 * Never throws even if storage is disabled, restricted, or contains invalid JSON.
 */
export function loadPreviousQuoteIds(storage: StorageAdapter | null = getDefaultStorage()): QuoteIdMap {
  if (!storage) {
    return {};
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }

    const sanitized: QuoteIdMap = {};
    for (const [traditionId, quoteId] of Object.entries(parsed)) {
      if (typeof traditionId === 'string' && typeof quoteId === 'string' && quoteId.trim().length > 0) {
        sanitized[traditionId] = quoteId;
      }
    }
    return sanitized;
  } catch {
    return {};
  }
}

/**
 * Safely persists the currently displayed quote IDs to localStorage.
 * Silently ignores storage failures (e.g., private mode, disabled storage, quota limits).
 */
export function saveCurrentQuoteIds(
  quoteIds: QuoteIdMap,
  storage: StorageAdapter | null = getDefaultStorage(),
): boolean {
  if (!storage) {
    return false;
  }

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(quoteIds));
    return true;
  } catch {
    return false;
  }
}

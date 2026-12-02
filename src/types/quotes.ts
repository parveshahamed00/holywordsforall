export type TraditionId =
  | 'christianity'
  | 'islam'
  | 'hinduism'
  | 'buddhism'
  | 'sikhism'
  | 'judaism'
  | 'jainism'
  | 'zoroastrianism'
  | 'bahai'
  | 'taoism'
  | 'confucianism'
  | 'shinto';

export interface SacredQuote {
  id: string;
  text: string;
  book: string;
  reference: string;
  theme?: string;
  translation?: string;
  source_url?: string;
  verification_status?: string;
}

export interface SacredTradition {
  id: string;
  name: string;
  sacred_text_label?: string;
  texts?: string[];
  quotes: SacredQuote[];
}

export interface SacredQuotesDataset {
  website?: string;
  description?: string;
  total_religions?: number;
  quotes_per_religion?: number;
  religions: SacredTradition[];
}

export interface SelectedTraditionQuote {
  tradition: SacredTradition;
  quote: SacredQuote;
}

export interface DatasetValidationReport {
  isValid: boolean;
  traditionCount: number;
  validQuoteCount: number;
  skippedQuotes: number;
  issues: string[];
}

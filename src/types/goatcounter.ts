export interface GoatCounterVisitCountOptions {
  append?: string;
  type?: 'html' | 'svg' | 'png';
  path?: string;
  no_branding?: boolean;
  attr?: Record<string, string>;
  style?: string;
  start?: string;
  end?: string;
}

export interface GoatCounterClient {
  count?: (vars?: Record<string, unknown>) => void;
  visit_count?: (options?: GoatCounterVisitCountOptions) => void;
  no_onload?: boolean;
  no_events?: boolean;
  allow_local?: boolean;
  allow_frame?: boolean;
  endpoint?: string;
}

declare global {
  interface Window {
    goatcounter?: GoatCounterClient;
  }
}

export {};

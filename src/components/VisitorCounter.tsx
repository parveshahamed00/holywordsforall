import React, { useEffect, useState } from 'react';

const GOATCOUNTER_TOTAL_URL = 'https://holywordsforall.goatcounter.com/counter/TOTAL.json';

type CounterState =
  | { status: 'loading' }
  | { status: 'loaded'; count: string }
  | { status: 'error' };

export const VisitorCounter: React.FC = () => {
  const [state, setState] = useState<CounterState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    async function loadVisitorCount() {
      try {
        const response = await fetch(GOATCOUNTER_TOTAL_URL, {
          method: 'GET',
          mode: 'cors',
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const payload: unknown = await response.json();
        const rawCount =
          payload &&
          typeof payload === 'object' &&
          'count' in payload &&
          typeof (payload as { count?: unknown }).count === 'string'
            ? (payload as { count: string }).count.trim()
            : '';

        if (!rawCount) {
          throw new Error('Missing count field');
        }

        if (!controller.signal.aborted) {
          setState({ status: 'loaded', count: rawCount });
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (!controller.signal.aborted) {
          setState({ status: 'error' });
        }
      }
    }

    loadVisitorCount();

    return () => {
      controller.abort();
    };
  }, []);

  const accessibleLabel =
    state.status === 'loaded'
      ? `Total visitors: ${state.count}`
      : state.status === 'loading'
        ? 'Loading total visitors'
        : 'Visitor count unavailable';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={accessibleLabel}
      title={accessibleLabel}
      className="inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-white py-1.5 pl-2 pr-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.03),0_2px_8px_rgba(0,0,0,0.02)] transition-[border-color,box-shadow] duration-200 hover:border-[#DCDCDC] hover:shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
    >
      <span
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F4F6FA] text-[#3B4E87]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" className="protected-asset h-3.5 w-3.5">
          <path
            d="M2.25 12s3.5-6.25 9.75-6.25S21.75 12 21.75 12s-3.5 6.25-9.75 6.25S2.25 12 2.25 12Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="12"
            r="2.65"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </span>

      <span className="font-sans text-[12px] font-medium tracking-wide text-[#666666]">
        Visitors
      </span>

      <span className="h-3 w-px bg-[#EAEAEA]" aria-hidden="true" />

      {state.status === 'loading' ? (
        <span
          className="inline-block h-3.5 w-6 animate-pulse rounded bg-[#EEEEEE] motion-reduce:animate-none"
          aria-hidden="true"
        />
      ) : state.status === 'loaded' ? (
        <span className="font-sans text-[13px] font-semibold tabular-nums text-[#202124]">
          {state.count}
        </span>
      ) : (
        <span className="font-sans text-[13px] font-medium text-[#666666]" aria-hidden="true">
          —
        </span>
      )}
    </div>
  );
};

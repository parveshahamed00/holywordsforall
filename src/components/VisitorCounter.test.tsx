import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { VisitorCounter } from './VisitorCounter';

describe('VisitorCounter', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows loading state then displays the fetched GoatCounter TOTAL count with icon', async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchPromise = new Promise<Response>((resolve) => {
      resolveFetch = resolve;
    });

    vi.spyOn(globalThis, 'fetch').mockReturnValue(fetchPromise);

    render(<VisitorCounter />);

    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-label', 'Loading total visitors');
    expect(screen.getByText('Visitors')).toBeInTheDocument();
    expect(status.querySelector('svg')).not.toBeNull();

    resolveFetch(
      new Response(JSON.stringify({ count: '1,248', count_unique: '1,248' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    await waitFor(() => {
      expect(screen.getByText('1,248')).toBeInTheDocument();
    });
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'Total visitors: 1,248');
  });

  it('displays graceful fallback when GoatCounter fetch fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network blocked'));

    render(<VisitorCounter />);

    await waitFor(() => {
      expect(screen.getByText('—')).toBeInTheDocument();
    });
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'Visitor count unavailable');
  });
});

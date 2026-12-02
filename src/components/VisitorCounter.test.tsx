import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { VisitorCounter } from './VisitorCounter';

describe('VisitorCounter', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renders the redesigned Total Visitors counter with eye icon and Toolszu tracker image', () => {
    render(<VisitorCounter />);

    expect(screen.getByText('Total Visitors')).toBeInTheDocument();

    const link = screen.getByRole('link', { name: 'Total Visitors' });
    expect(link).toHaveAttribute('href', 'https://toolszu.com/tools/website-visitor-counter/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.querySelector('svg')).toBeInTheDocument();

    const img = screen.getByRole('img', { name: 'Total Visitors' });
    expect(img).toHaveAttribute(
      'src',
      'https://toolszu.com/tools/website-visitor-counter/tracker.php?id=3a82cdf483650328ee5bdf0a8a26dd16a3c338cc96aea0ca2a6656e1ce231582',
    );
  });

  it('does not fetch or poll any visitor-counter API', async () => {
    vi.useFakeTimers();
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const { unmount } = render(<VisitorCounter />);

    await act(async () => {
      vi.advanceTimersByTime(60_000);
    });

    expect(fetchSpy).not.toHaveBeenCalled();
    unmount();
  });
});
